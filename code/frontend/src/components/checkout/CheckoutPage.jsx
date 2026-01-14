'use client';
import React, { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import '@/style/checkout/Checkout.css'
import PageIntro from '@/components/PageIntro'
import { fetchProductById } from '@/services/product'
import { getUserInfo, getUserContacts } from '@/services/user'
import { getAvailableVouchers } from '@/services/voucher'
import { createOrder } from '@/services/receipt'
import { createPaymentLink, getPaymentStatus } from '@/services/payment'
import Loading from '@/components/Loading'
import { useAuth } from '@/context/AuthContext'
import { useCart } from '@/context/CartContext'
import formatMoney from '@/lib/formatPrice'
import QRCode from "react-qr-code";

import { toast } from 'sonner';

export default function CheckoutPage() {
	const searchParams = useSearchParams();
	const router = useRouter();
	const { user, loading: authLoading } = useAuth();
	const { getSelectedItems, removeSelected } = useCart();

	const [checkoutItems, setCheckoutItems] = useState([]);
	const [loading, setLoading] = useState(true);

	// Shipping info state
	const [formData, setFormData] = useState({
		fullName: '',
		phone: '',
		address: '',
		note: ''
	});
	const [paymentMethod, setPaymentMethod] = useState('cod');

	// Voucher & Contact State
	const [userContacts, setUserContacts] = useState([]);
	const [defaultContact, setDefaultContact] = useState(null);
	const [shipVouchers, setShipVouchers] = useState([]);
	const [productVouchers, setProductVouchers] = useState([]);
	const [selectedShipVoucher, setSelectedShipVoucher] = useState(null);
	const [selectedProductVoucher, setSelectedProductVoucher] = useState(null);

	const [selectedContactId, setSelectedContactId] = useState(null);
	const [isDropdownOpen, setIsDropdownOpen] = useState(false);

	// PayOS State
	const [showQRCode, setShowQRCode] = useState(false);
	const [isPaid, setIsPaid] = useState(false);
	const [payOSData, setPayOSData] = useState(null);

	// Polling Payment Status
	useEffect(() => {
		let intervalId;
		if (showQRCode && payOSData && payOSData.orderCode && !isPaid) {
			console.log("Starting polling for payment status:", payOSData.orderCode);
			intervalId = setInterval(async () => {
				try {
					const statusData = await getPaymentStatus(payOSData.orderCode);
					console.log("Payment polling status:", statusData);

					if (statusData.status === "PAID" || statusData.status === "đã thanh toán") {
						clearInterval(intervalId);
						setIsPaid(true); // Update state to show success UI
					} else if (statusData.status === "CANCELLED") {
						clearInterval(intervalId);
						toast.error("Thanh toán đã bị hủy.");
						setShowQRCode(false);
					}
				} catch (error) {
					console.error("Polling error", error);
				}
			}, 3000);
		}
		return () => clearInterval(intervalId);
	}, [showQRCode, payOSData, isPaid]);
	const [isCheckingPayment, setIsCheckingPayment] = useState(false);

	// Fetch User Info
	useEffect(() => {
		if (!authLoading && !user) {
			router.replace('/login');
		} else if (user) {
			getUserInfo().then(userInfo => {
				setFormData(prev => ({
					...prev,
					fullName: userInfo.fullname || user.name || '',
					phone: userInfo.phonenumber || user.phone || '',
					address: userInfo.address || ''
				}));
			}).catch(err => {
				console.error("Failed to fetch user info for checkout", err);
				setFormData(prev => ({
					...prev,
					fullName: user.fullname || user.name || '',
					phone: user.phone || user.phonenumber || '',
					address: user.address || ''
				}));
			});

			// Fetch User Contacts
			if (user.userid) {
				getUserContacts() // Service uses token, no ID needed
					.then(contacts => {
						console.log("Fetched Contacts:", contacts);
						// Filter to show ONLY default contact(s) as requested
						const defaultContacts = contacts.filter(c => c.is_default === 'TRUE' || c.is_default === true);

						// Set contacts to only default ones
						setUserContacts(contacts);
						setDefaultContact(defaultContacts);

						if (defaultContacts.length > 0) {
							handleSelectContact(defaultContacts[0]);
						}
					})
					.catch(e => console.error("Failed to fetch contacts", e));
			}
		}
	}, [authLoading, user, router]);

	// Load Items (from Params or Cart)
	useEffect(() => {
		const productId = searchParams.get('productId');
		const quantity = parseInt(searchParams.get('quantity') || '1');

		const fetchVouchers = async (items) => {
			if (user && items.length > 0) {
				const voucherData = await getAvailableVouchers(items.map(i => ({ productId: i.product.productid, quantity: i.quantity })));
				setShipVouchers(voucherData.shipVouchers || []);
				setProductVouchers(voucherData.productVouchers || []);
			}
		};

		if (productId) {
			// Single Item Checkout (Buy Now)
			setLoading(true);
			fetchProductById(productId)
				.then(async data => {
					if (data) {
						const items = [{
							product: data,
							quantity: quantity
						}];
						setCheckoutItems(items);
						await fetchVouchers(items);
					}
				})
				.catch(err => console.error(err))
				.finally(() => setLoading(false));
		} else {
			// Cart Checkout
			const items = getSelectedItems();
			if (items.length > 0) {
				// Fetch fresh product data to ensure we have ptypeid and latest info
				setLoading(true);
				Promise.all(items.map(async (item) => {
					try {
						const id = item.product.productid || item.product._id || item.product.id;
						const freshProduct = await fetchProductById(id);
						if (freshProduct) {
							return { ...item, product: freshProduct };
						}
						return item;
					} catch (e) {
						console.error("Failed to refresh item", item, e);
						return item;
					}
				})).then(enrichedItems => {
					console.log("Enriched Items:", enrichedItems);
					setCheckoutItems(enrichedItems);
					fetchVouchers(enrichedItems);
				}).finally(() => setLoading(false));
			} else {
				setLoading(false);
			}
		}
	}, [searchParams, user]);

	const handleSelectContact = (contact) => {
		setSelectedContactId(contact.contactid);
		setFormData(prev => ({
			...prev,
			fullName: contact.receiver || '',
			phone: contact.phonenumber || '',
			address: contact.address || '',
			note: ''
		}));
	};

	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setFormData(prev => ({ ...prev, [name]: value }));
		// Do not clear selected contact when editing note
	}

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!selectedContactId) {
			toast.error("Vui lòng chọn địa chỉ giao hàng từ danh sách.");
			return;
		}

		// Recalculate totals for payload (safety)
		let productDiscount = 0;
		if (selectedProductVoucher) {
			const discountPercent = Number(selectedProductVoucher.discount);
			let eligibleTotal = 0;
			if (selectedProductVoucher.ptypeid === null) {
				eligibleTotal = totalProductPrice;
			} else {
				eligibleTotal = checkoutItems.reduce((acc, item) => {
					if (item.product.ptypeid == selectedProductVoucher.ptypeid) {
						return acc + (item.product.priceperunit * item.quantity);
					}
					return acc;
				}, 0);
			}
			productDiscount = eligibleTotal * (discountPercent / 100);
		}
		const shipDiscount = selectedShipVoucher ? Number(selectedShipVoucher.discount) : 0;
		const finalTotal = Math.max(0, totalProductPrice - productDiscount + shippingFee - shipDiscount);


		const payload = {
			...formData,
			receiver: formData.fullName, // Map to backend expected field
			userNote: formData.note,     // Map to backend expected field
			shipCost: shippingFee,       // Add ship cost
			totalMoney: finalTotal,      // Add total money
			contactId: selectedContactId,
			sVoucherId: selectedShipVoucher?.voucherid || null,
			pVoucherId: selectedProductVoucher?.voucherid || null,
			items: checkoutItems.map(item => ({
				productId: item.product.productid,
				quantity: item.quantity,
				price: item.product.priceperunit,
				frequency: item.subscription_frequency,
				is_subscription: item.is_subscription
			})),
			payingMethod: paymentMethod === 'cod' ? 'Cash' : 'E-banking'
		};

		console.log("Submitting Order:", payload);

		try {
			setLoading(true);
			const res = await createOrder(payload);

			// After success order
			const isCartCheckout = !searchParams.get('productId');
			if (isCartCheckout) {
				removeSelected(); // Clear bought items from cart
			}

			if (paymentMethod === 'banking') {
				// If Banking, Create Payment Link
				const identifier = res.receiptId || res.subscriptionId || res.subscriptionid; // From Backend Response
				if (identifier) {
					const paymentPayload = {
						orderCode: identifier,
						amount: finalTotal,
						description: `Thanh toan don hang ${receiptId}`,
						buyerName: formData.fullName,
						buyerPhone: formData.phone,
						buyerAddress: formData.address,
						items: checkoutItems.map(item => ({
							name: item.product.productname,
							quantity: item.quantity,
							price: item.product.priceperunit
						}))
					};
					const paymentRes = await createPaymentLink(paymentPayload);
					console.log("PayOS Response", paymentRes);
					setPayOSData({ ...paymentRes, orderCode: receiptId }); // Save orderCode for polling
					setShowQRCode(true);
				} else {
					toast.error("Tạo đơn hàng thành công nhưng không lấy được mã đơn hàng để thanh toán.");
					router.push('/');
				}
			} else {
				// COD
				toast.success('Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại Farmily.');
				router.push('/');
			}

		} catch (err) {
			console.error(err);
			toast.error(err.message || "Đặt hàng thất bại. Vui lòng thử lại.");
		} finally {
			setLoading(false);
		}
	}

	const handleFinishPayment = () => {
		// Here we could verify payment status again if needed, or just redirect
		// For better experience, we might want to poll status or just let user click "Completed"
		router.push('/');
	};

	if (authLoading || loading) return <Loading />;

	// Calculate totals
	const shippingFee = 30000;
	const totalProductPrice = checkoutItems.reduce((acc, item) => {
		const price = item.product.priceperunit || 0;
		return acc + (price * item.quantity);
	}, 0);
	const finalTotal = totalProductPrice + shippingFee;

	return (
		<div className="Checkout-page">
			<PageIntro text='Thanh toán' />

			<form className="Checkout-container" onSubmit={handleSubmit}>
				<div className="Checkout-left">
					<div className="Checkout-section">
						<div className="flex justify-between items-center mb-4 border-b pb-2">
							<h3 className="Checkout-title !mb-0 !border-none">Thông tin giao hàng</h3>
						</div>

						{/* Always show contact list as boxes */}
						{(true) ? (
							<>
								{userContacts.length > 0 ? (
									<>
										{/* dropdown select shipping info */}
										<div className="flex flex-col mb-4 relative">
											<label className="text-sm font-medium text-gray-700 mb-1">Chọn địa chỉ giao hàng</label>

											{/* Custom Dropdown Trigger */}
											<div
												className="Checkout-input flex justify-between items-center cursor-pointer bg-white"
												onClick={() => setIsDropdownOpen(!isDropdownOpen)}
											>
												<span className={`${selectedContactId ? 'text-gray-800' : 'text-gray-500'}`}>
													{selectedContactId
														? (() => {
															const c = userContacts.find(x => x.contactid == selectedContactId);
															return c ? `${c.receiver} - ${c.phonenumber}` : "-- Chọn địa chỉ --";
														})()
														: "-- Chọn địa chỉ --"
													}
												</span>
												<svg className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
											</div>

											{/* Custom Dropdown Options */}
											{isDropdownOpen && (
												<div className="absolute top-[70px] left-0 w-full bg-white border border-green-500 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
													{userContacts.map(contact => (
														<div
															key={contact.contactid}
															className={`p-3 border-b border-gray-100 hover:bg-green-50 cursor-pointer flex flex-col gap-1 ${selectedContactId === contact.contactid ? 'bg-green-50' : ''}`}
															onClick={() => {
																handleSelectContact(contact);
																setIsDropdownOpen(false);
															}}
														>
															<div className="flex justify-between items-center">
																<span className="font-bold text-gray-800">{contact.receiver}</span>
																<span className="text-sm font-medium text-gray-600">{contact.phonenumber}</span>
															</div>
															<p className="text-xs text-gray-500 line-clamp-2">{contact.address}</p>
														</div>
													))}
												</div>
											)}
										</div>

										{/* Display single selected/default contact box */}
										{(() => {
											// Find selected contact or use first default contact
											const displayContact = selectedContactId
												? userContacts.find(c => c.contactid == selectedContactId)
												: defaultContact[0];

											return displayContact ? (
												<div className="mb-4">
													<p className="font-semibold mb-2">Địa chỉ giao hàng đã chọn:</p>
													<div className="border-2 border-green-500 bg-green-50 rounded-lg p-4 shadow-md">
														<div className="flex justify-between items-start mb-2">
															<p className="font-bold text-base text-gray-800">{displayContact.receiver}</p>
															<span className="text-green-600 bg-green-100 text-xs px-2 py-0.5 rounded-full font-bold">Đã chọn</span>
														</div>
														<p className="text-sm font-medium text-gray-700 mb-2">
															<span className="font-semibold">SĐT:</span> {displayContact.phonenumber}
														</p>
														<p className="text-sm text-gray-600">
															<span className="font-semibold">Địa chỉ:</span> {displayContact.address}
														</p>
													</div>
												</div>
											) : null;
										})()}
									</>
								) : (
									<div className="mb-4 p-3 bg-yellow-50 text-yellow-800 rounded border border-yellow-200">
										<p>Bạn chưa có địa chỉ mặc định. Vui lòng chọn địa chỉ giao hàng trong <a href="/account" className="text-green-600 underline font-medium">hồ sơ cá nhân</a>.</p>
									</div>
								)}
								<div className="Checkout-form-group mt-4">
									<label>Ghi chú</label>
									<textarea
										className="Checkout-input"
										name="note"
										placeholder="Ghi chú cho đơn hàng (tùy chọn)"
										value={formData.note}
										onChange={handleInputChange}
										rows={2}
									/>
								</div>
							</>
						) : null}
					</div>

					<div className="Checkout-section">
						<h3 className="Checkout-title">Phương thức thanh toán</h3>
						<div className="Checkout-payment-methods">
							<label className="Checkout-payment-method">
								<input
									type="radio"
									name="paymentParams"
									value="cod"
									checked={paymentMethod === 'cod'}
									onChange={(e) => setPaymentMethod(e.target.value)}
								/>
								<span>Thanh toán khi nhận hàng (COD)</span>
							</label>
							<label className="Checkout-payment-method">
								<input
									type="radio"
									name="paymentParams"
									value="banking"
									checked={paymentMethod === 'banking'}
									onChange={(e) => setPaymentMethod(e.target.value)}
								/>
								<span>Chuyển khoản ngân hàng (QR Code)</span>
							</label>
						</div>
					</div>
				</div>

				<div className="Checkout-right">
					<div className="Checkout-section">
						<h3 className="Checkout-title">Đơn hàng của bạn</h3>

						{checkoutItems.length > 0 ? (
							<div className="Checkout-items-list">
								{checkoutItems.map((item, index) => (
									<div key={index} className="Checkout-product-item">
										<img
											src={item.product.productimage || '/images/RedApple.jpg'}
											alt={item.product.productname}
											className="Checkout-product-img"
										/>
										<div className="Checkout-product-info">
											<h4>{item.product.productname}</h4>
											{item.is_subscription && (
												<p className="text-xs text-green-600 font-bold mb-1">
													<i className="bi bi-arrow-repeat mr-1"></i>
													Giao định kỳ: {item.subscription_frequency}
												</p>
											)}
											<p>Số lượng: {item.quantity * (item.product.unitamount || 1)} {item.product.unit || 'kg'}</p>
											<p>{formatMoney(item.product.priceperunit || 0)} / {item.product.unitamount || 1} {item.product.unit || 'kg'}</p>
										</div>
									</div>
								))}
							</div>
						) : (
							<p className="text-gray-500 italic">Chưa có sản phẩm nào được chọn.</p>
						)}

						<div className="Checkout-summary-row mt-4 pt-4 border-t">
							<span>Tạm tính</span>
							<span>{formatMoney(totalProductPrice)}</span>
						</div>

						{/* Voucher Selection */}
						<div className="mt-4 border-t pt-4">
							<h4 className="font-semibold mb-2 text-sm text-gray-700 font-bold">Voucher Vận Chuyển</h4>
							{shipVouchers.length > 0 ? (
								<div className="flex overflow-x-auto gap-3 pb-4 mb-2 custom-scrollbar no-scrollbar-y">
									{shipVouchers.map(v => (
										<div
											key={v.voucherid}
											className={`min-w-[160px] p-3 border-2 rounded-xl cursor-pointer flex flex-col justify-center gap-1 transition-all shadow-sm shrink-0 ${selectedShipVoucher?.voucherid === v.voucherid
												? 'border-green-500 bg-green-50'
												: 'border-dashed border-gray-300 hover:border-green-300 bg-white'
												}`}
											onClick={() => setSelectedShipVoucher(selectedShipVoucher?.voucherid === v.voucherid ? null : v)}
										>
											<div className="flex justify-between items-start">
												<span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Ship</span>
												{selectedShipVoucher?.voucherid === v.voucherid && <span className="text-green-600 font-bold">✓</span>}
											</div>
											<p className="font-bold text-xs text-gray-800 line-clamp-1 mt-1">{v.vouchertitle}</p>
											<p className="text-sm font-black text-green-600">{formatMoney(v.discount)}</p>
											<p className="text-[10px] text-gray-400 italic">HSD: {v.enddate}</p>
										</div>
									))}
								</div>
							) : <p className="text-xs text-gray-400 mb-4 italic px-2">Không có voucher vận chuyển phù hợp.</p>}

							<h4 className="font-semibold mb-2 mt-2 text-sm text-gray-700 font-bold">Voucher Sản Phẩm</h4>
							{productVouchers.length > 0 ? (
								<div className="flex overflow-x-auto gap-3 pb-4 mb-2 custom-scrollbar no-scrollbar-y">
									{productVouchers.map(v => (
										<div
											key={v.voucherid}
											className={`min-w-[160px] p-3 border-2 rounded-xl cursor-pointer flex flex-col justify-center gap-1 transition-all shadow-sm shrink-0 ${selectedProductVoucher?.voucherid === v.voucherid
												? 'border-green-500 bg-green-50 scale-[1.02]'
												: 'border-dashed border-gray-300 hover:border-green-300 bg-white'
												}`}
											onClick={() => setSelectedProductVoucher(selectedProductVoucher?.voucherid === v.voucherid ? null : v)}
										>
											<div className="flex justify-between items-start">
												<span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${v.producttype ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
													{v.producttype ? v.producttype.ptypename : 'All Products'}
												</span>
												{selectedProductVoucher?.voucherid === v.voucherid && <span className="text-green-600 font-bold">✓</span>}
											</div>
											<p className="font-bold text-xs text-gray-800 line-clamp-1 mt-1">{v.vouchertitle}</p>
											<p className="text-sm font-black text-green-600">{Number(v.discount)}%</p>
											<p className="text-[10px] text-gray-400 italic">HSD: {v.enddate}</p>
										</div>
									))}
								</div>
							) : <p className="text-xs text-gray-400 mb-4 italic px-2">Không có voucher sản phẩm phù hợp.</p>}
						</div>

						<div className="Checkout-summary-row">
							<span>Phí vận chuyển</span>
							<span>{formatMoney(shippingFee)}</span>
						</div>

						{selectedShipVoucher && (
							<div className="Checkout-summary-row text-green-600">
								<span>Voucher Vận Chuyển</span>
								<span>-{formatMoney(selectedShipVoucher.discount)}</span>
							</div>
						)}
						{selectedProductVoucher && (
							<div className="Checkout-summary-row text-green-600">
								<span>Voucher {selectedProductVoucher.producttype ? selectedProductVoucher.producttype.ptypename : 'Sản Phẩm'} (-{Number(selectedProductVoucher.discount)}%)</span>
								<span>
									-{(() => {
										const discountPercent = Number(selectedProductVoucher.discount);
										let eligibleTotal = 0;
										if (selectedProductVoucher.ptypeid === null) {
											eligibleTotal = totalProductPrice;
										} else {
											eligibleTotal = checkoutItems.reduce((acc, item) => {
												// Use loose equality for safety between string/number IDs
												if (item.product.ptypeid == selectedProductVoucher.ptypeid) {
													return acc + (item.product.priceperunit * item.quantity);
												}
												return acc;
											}, 0);
										}
										return formatMoney(eligibleTotal * (discountPercent / 100));
									})()}
								</span>
							</div>
						)}

						<div className="Checkout-total">
							<span>Tổng cộng</span>
							<span>
								{(() => {
									// Calculate Product Discount
									let productDiscount = 0;
									if (selectedProductVoucher) {
										const discountPercent = Number(selectedProductVoucher.discount); // Assuming discount is percentage (e.g., 10 for 10%)
										let eligibleTotal = 0;

										if (selectedProductVoucher.ptypeid === null) {
											// Applies to all products
											eligibleTotal = totalProductPrice;
										} else {
											// Applies to specific product type
											eligibleTotal = checkoutItems.reduce((acc, item) => {
												if (item.product.ptypeid == selectedProductVoucher.ptypeid) {
													return acc + (item.product.priceperunit * item.quantity);
												}
												return acc;
											}, 0);
										}
										productDiscount = eligibleTotal * (discountPercent / 100);
									}

									// Calculate Ship Discount (Fixed Amount)
									const shipDiscount = selectedShipVoucher ? Number(selectedShipVoucher.discount) : 0;

									// Final Total
									// Ensure non-negative
									const final = Math.max(0, totalProductPrice - productDiscount + shippingFee - shipDiscount);
									return formatMoney(final);
								})()}
							</span>
						</div>

						<button className="Checkout-btn" type="submit" disabled={checkoutItems.length === 0}>
							Đặt hàng
						</button>
					</div>
				</div>
			</form>

			{showQRCode && payOSData && (
				<div className="Checkout-qr-overlay">
					<div className="Checkout-qr-modal">
						{!isPaid ? (
							<>
								<h3 className="Checkout-qr-title">Quét mã để thanh toán</h3>
								<div style={{ height: "auto", margin: "0 auto", maxWidth: 200, width: "100%" }}>
									<QRCode
										size={256}
										style={{ height: "auto", maxWidth: "100%", width: "100%" }}
										value={payOSData.qrCode}
										viewBox={`0 0 256 256`}
									/>
								</div>
								<p className="mt-4 text-center text-gray-600">
									Sử dụng ứng dụng ngân hàng của bạn để quét mã QR này.
									<br />
									<span className="text-sm italic text-green-600 font-bold animate-pulse">
										Đang chờ thanh toán...
									</span>
								</p>
								<div className="Checkout-qr-actions" style={{ justifyContent: 'center' }}>
									<button
										className="Checkout-qr-close"
										onClick={() => setShowQRCode(false)}
									>
										Đóng
									</button>
								</div>
							</>
						) : (
							<div className="flex flex-col items-center justify-center py-6">
								<div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
									<svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
									</svg>
								</div>
								<h3 className="text-xl font-bold text-gray-800 mb-2">Thanh toán thành công!</h3>
								<p className="text-gray-600 text-center mb-6">Đơn hàng của bạn đã được xác nhận.</p>
								<button
									className="Checkout-btn !w-full"
									onClick={() => router.push('/')}
								>
									Về trang chủ
								</button>
							</div>
						)}
					</div>
				</div>
			)}
		</div>
	)
}
