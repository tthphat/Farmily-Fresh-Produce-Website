'use client'
import React, { useEffect, useState } from 'react'
import '@/style/product/product-detail/ProductDetail.css'
import Devider from '@/components/Devider'
import PageIntro from '@/components/PageIntro'
import SectionTextDecor from '@/components/SectionTextDecor'
import NewsSection from '@/components/NewsSection'
import QuantityStepper from '@/components/QuantityStepper'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import Loading from '@/components/Loading'
import { fetchProductById, fetchProducts, fetchProductRatings } from '@/services/product'
import { useCart } from '@/context/CartContext'
import RatingSection from './RatingSection'
// import RatingForm from './RatingForm'
import { useAiRecipe } from '@/services/useAiRecipe';
import { renderStars } from './RenderStars'
import { getRightPrice } from '@/components/ProductDisplay'
import { repeatProductDisplays } from '../Product'
import { useAuth } from '@/context/AuthContext'

// Tạm thời: buying chưa có API riêng
const DEFAULT_BUYING_COUNT = 0;

const DEFAULT_CUSTOMER_COUNT = 1;

export default function ProductDetail() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const [product, setProduct] = useState(null);
	const [otherProducts, setOtherProducts] = useState([]);
	const [loadingProduct, setLoadingProduct] = useState(true);
	const [error, setError] = useState(null);
	const [ratings, setRatings] = useState([]);
	const [averageRating, setAverageRating] = useState(0);
	const [ratingCount, setRatingCount] = useState(0);
	const [buyingQuantity, setBuyingQuantity] = useState(1);
	const { addToCart, cartItems } = useCart();
	const { user } = useAuth();
	const [isZoomOpen, setIsZoomOpen] = useState(false);
	const [zoomScale, setZoomScale] = useState(1);
	const [showToast, setShowToast] = useState(false);
	const [subscriptionFrequency, setSubscriptionFrequency] = useState('Mỗi tháng');

	const handleSubscribe = () => {
		if (!user) {
			router.push('/login');
			return;
		}
		if (!product) return;

		// Add to cart with frequency
		addToCart(product, buyingQuantity, subscriptionFrequency);

		// Show Toast
		setShowToast(true);
		setTimeout(() => setShowToast(false), 3000);
	};

	useEffect(() => {
		if (isZoomOpen) {
			const prevOverflow = document.body.style.overflow;
			document.body.style.overflow = 'hidden';
			return () => {
				document.body.style.overflow = prevOverflow;
			};
		}
	}, [isZoomOpen]);

	const handleCloseZoom = () => {
		setIsZoomOpen(false);
		setZoomScale(1);
	};

	const handleZoom = (delta) => {
		setZoomScale(prev => {
			const next = Math.min(4, Math.max(1, prev + delta));
			return Number(next.toFixed(2));
		});
	};

	const handleWheelZoom = (event) => {
		// Ngăn cuộn trang khi đang zoom ảnh
		event.preventDefault();
		const delta = event.deltaY < 0 ? 0.25 : -0.25;
		handleZoom(delta);
	};

	// Thêm sản phẩm vào giỏ hàng
	const handleAddToCart = (e) => {
		e.preventDefault();
		e.stopPropagation();
		if (!user) {
			router.push('/login');
			return;
		}
		if (!product) return;

		// Remove existence check to allow accumulation
		// addToCart in context already handles accumulation
		addToCart(product, buyingQuantity);

		// Show Toast
		setShowToast(true);
		setTimeout(() => setShowToast(false), 3000);
	};

	const handleBuyNow = () => {
		if (product) {
			router.push(`/checkout?productId=${product.productid}&quantity=${buyingQuantity}`);
		}
	};

	const { recipes, loading, getRecipes, setRecipes } = useAiRecipe();
	useEffect(() => {
		const id = searchParams.get('id');
		if (typeof setRecipes === 'function') {
			setRecipes([]);
		}
		if (!id) {
			setError('Không tìm thấy mã sản phẩm');
			setLoadingProduct(false);
			return;
		}

		let isMounted = true;

		async function load() {
			setLoadingProduct(true);
			setError(null);
			try {
				const data = await fetchProductById(id);
				if (isMounted) setProduct(data);

				const listData = await fetchProducts();
				if (isMounted) {
					const productList = Array.isArray(listData) ? listData : (listData.products || []);
					const others = productList.filter(p => p.productid !== data.productid).slice(0, 5);
					setOtherProducts(others);
				}

				const ratingResult = await fetchProductRatings(id);
				if (isMounted && ratingResult) {
					setRatings(ratingResult.ratings || []);
					setAverageRating(ratingResult.averageRating || 0);
					setRatingCount(ratingResult.ratingCount || 0);
				}
			} catch (err) {
				console.error('Load product detail failed', err);
				if (isMounted) setError(err.message || 'Không thể tải chi tiết sản phẩm');
			} finally {
				if (isMounted) setLoadingProduct(false);
			}
		}

		load();
		return () => {
			isMounted = false;
		};
	}, [searchParams, setRecipes]);

	if (loadingProduct) {
		return <Loading />;
	}

	if (error) {
		return (
			<div className="PDetail-page">
				<PageIntro text='Chi tiết sản phẩm' />
				{/* <div className="PDetail-container">
					<p className="text-center text-red-500 mt-4">{error}</p>
				</div> */}
			</div>
		);
	}

	if (!product) {
		return null;
	}

	return (
		<div className="PDetail-page">
			<PageIntro text='Chi tiết sản phẩm' />

			<div className="PDetail-container">
				<section className="PDetail-product-info">
					<div className="product-image">
						<button
							type="button"
							className="product-image-button"
							onClick={() => setIsZoomOpen(true)}
						>
							<img src={product.productimage || '/images/RedApple.jpg'} alt="product" />
						</button>
					</div>

					<div className="PDetail-text">
						<div className="product-title">
							<div className="title">
								<h5>Sản phẩm:</h5>
								<p>{product.productname}</p>
							</div>
							<div className="info">
								{getRightPrice({ price: product.priceperunit || 0, unitAmount: product.unitamount || 1, unit: product.unit || 'kg' })}
								<p>Lượt mua: {DEFAULT_BUYING_COUNT}</p>
								<p>Tồn kho: <span id="strong" className='text-[var(--green)]'>{product.storage}</span></p>
							</div>
						</div>

						<div className="buying-info">
							<p><span id='strong' className='mr-[10px]'>Số lượng cần mua:</span> {buyingQuantity * (product.unitamount || 1)} {product.unit || 'kg'}</p>
							<QuantityStepper
								number={buyingQuantity}
								onIncrease={() => {
									if (buyingQuantity + 1 > product.storage) {
										alert('Số lượng muốn chọn vượt quá tồn kho!')
										return;
									}
									setBuyingQuantity(q => q + 1)
								}}
								onDecrease={() => {
									if (buyingQuantity - 1 < 1) {
										alert('Số lượng muốn chọn không hợp lệ!')
									}
									setBuyingQuantity(q => Math.max(1, q - 1))
								}}
							/>
							<div>
								<span id='strong' className='mr-[10px]'>Tổng tiền thanh toán:</span>
								<span className='total-cost'>{(buyingQuantity * (product.priceperunit || 0)).toLocaleString('vi-VN')}đ</span>
							</div>
						</div>

						<div className="rating-info">
							<p id='strong'>Đánh giá:</p>
							<div className="stars">
								{renderStars(averageRating || 0)}
								<span className='ml-[10px]'>{(averageRating || 0).toFixed(1)}</span>
							</div>
							<p className='rating-score'>({ratingCount} lượt đánh giá)
								<Link className='comment-anchor' href='#user-rating'>Xem chi tiết</Link>
							</p>
						</div>

						<div className="buttons">
							<button id="greenButtonDecor" onClick={handleBuyNow}>Mua ngay</button>
							<button id="greenOutlineButtonDecor" onClick={handleAddToCart}><i className="bi bi-cart-plus"></i> Thêm vào giỏ hàng</button>
						</div>

						{/* Subscription Section */}
						<div className="mt-4 pt-4 border-t border-dashed border-green-200">
							<h4 className="font-bold text-green-800 text-sm mb-2 flex items-center">
								<i className="bi bi-clock-history mr-2"></i>
								Đăng ký giao hàng định kỳ
							</h4>
							<div className="flex flex-wrap gap-2 items-center">
								<select
									className="border border-green-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600 bg-white"
									value={subscriptionFrequency}
									onChange={(e) => setSubscriptionFrequency(e.target.value)}
								>
									<option value="Mỗi 2 tuần">Mỗi 2 tuần</option>
									<option value="Mỗi tháng">Mỗi tháng</option>
									<option value="Mỗi 2 tháng">Mỗi 2 tháng</option>
								</select>

								<button
									onClick={handleSubscribe}
									className="flex-1 bg-green-50 hover:bg-green-100 text-green-800 border border-green-300 font-bold py-2 px-4 rounded transition-colors text-sm flex items-center justify-center gap-2"
								>
									<i className="bi bi-calendar-plus"></i>
									Đăng ký ngay
								</button>
							</div>
							<p className="text-xs text-gray-500 mt-2 italic">
								* Sản phẩm sẽ được tự động thêm vào giỏ hàng và giao theo chu kỳ bạn chọn.
							</p>
						</div>
					</div>

				</section>

				{isZoomOpen && (
					<div
						className="image-zoom-overlay"
						onClick={handleCloseZoom}
					>
						<div
							className="image-zoom-content"
							onClick={(e) => e.stopPropagation()}
							onWheel={handleWheelZoom}
						>
							<button
								type="button"
								className="image-zoom-close"
								onClick={handleCloseZoom}
							>
								×
							</button>
							<div className="image-zoom-toolbar">
								<button
									type="button"
									className="zoom-btn"
									onClick={() => handleZoom(-0.25)}
									disabled={zoomScale <= 1}
								>
									-
								</button>
								<span className="zoom-percentage">{Math.round(zoomScale * 100)}%</span>
								<button
									type="button"
									className="zoom-btn"
									onClick={() => handleZoom(0.25)}
									disabled={zoomScale >= 4}
								>
									+
								</button>
							</div>
							<div className="image-zoom-img-wrapper">
								<img
									src={product.productimage || '/images/RedApple.jpg'}
									alt="product zoom"
									style={{ transform: `scale(${zoomScale})` }}
								/>
							</div>
						</div>
					</div>
				)}

				<div className="PDetail-description">
					<button
						className='AI-button'
						onClick={() => getRecipes(product.productid)}
						disabled={loading}
					>
						<i className="bi bi-stars mr-[10px]"></i>
						{loading ? 'Đang tính toán...' : 'Gợi ý món ăn từ AI'}
					</button>

					{/* Phần hiển thị kết quả AI trong ProductDetail.jsx */}
					{recipes?.length > 0 && (
						<div className="mt-8 space-y-6">
							<h3 className="text-xl font-bold text-green-700 flex items-center">
								<i className="bi bi-magic mr-2"></i> Gợi ý món ngon cho bạn
							</h3>

							{recipes.map((recipe, index) => (
								<div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
									{/* 1. Tiêu đề món ăn */}
									<h4 className="text-lg font-bold text-gray-800 mb-2">
										{index + 1}. {recipe.title}
									</h4>

									{/* 2. Phần Chuẩn bị */}
									<p className="text-sm text-gray-600 mb-4 italic">
										- {recipe.preparation}
									</p>

									<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
										{/* 3. Danh sách nguyên liệu */}
										<div>
											<span className="text-sm font-bold text-green-600 uppercase tracking-wider">Nguyên liệu:</span>
											<ul className="mt-2 space-y-1">
												{recipe.ingredients.map((ing, i) => (
													<li key={i} className="text-sm text-gray-700 flex items-center">
														<span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-2"></span>

														{/* Nếu AI trả về ID sản phẩm liên kết, dùng Link để chuyển trang */}
														{ing.linkedProductId ? (
															<Link
																href={`/product/product-detail?id=${ing.linkedProductId}`}
																className="text-green-600 font-semibold hover:underline flex items-center"
																onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
															>
																{ing.name}
																<i className="bi bi-arrow-right-short text-lg"></i>
															</Link>
														) : (
															// Nếu không có sản phẩm trong shop, hiện text thường
															<span>{ing.name || ing}</span>
														)}
													</li>
												))}
											</ul>
										</div>

										{/* 4. Các bước thực hiện */}
										<div>
											<span className="text-sm font-bold text-orange-600 uppercase tracking-wider">Cách làm:</span>
											<div className="mt-2 space-y-3">
												{recipe.steps.map((step, i) => (
													<div key={i} className="text-sm text-gray-700">
														<span className="font-bold text-orange-400 mr-1">{i + 1}.</span> {step}
													</div>
												))}
											</div>
										</div>
									</div>
								</div>
							))}
						</div>
					)}

					<SectionTextDecor text='Mô tả sản phẩm' />
					<div className='description'>
						<p>{product.productdescription || 'Hiện chưa có mô tả cho sản phẩm này.'}</p>

						{/* 🔵 Combo Items Display */}
						{product.items && product.items.length > 0 && (
							<div className="mt-8 border-t pt-4">
								<h6 className="font-bold text-green-700 text-lg mb-4">
									<i className="bi bi-basket mr-2"></i>Sản phẩm trong combo này:
								</h6>
								<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
									{product.items.map((item, index) => (
										<Link
											key={index}
											href={`/product/product-detail?id=${item.product?.productid}`}
											className="flex flex-col items-center p-3 border rounded-xl hover:shadow-md transition-shadow bg-gray-50 group"
										>
											<div className="relative w-20 h-20 mb-2">
												<img
													src={item.product?.productimage || '/images/RedApple.jpg'}
													alt={item.product?.productname}
													className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform"
												/>
												<span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full shadow-sm border-2 border-white">
													x{item.amount}
												</span>
											</div>
											<span className="text-sm font-semibold text-center text-gray-800 line-clamp-2">
												{item.product?.productname}
											</span>
											<span className="text-xs text-gray-500 mt-1">
												({item.product?.unitamount} {item.product?.unit})
											</span>
										</Link>
									))}
								</div>
							</div>
						)}
					</div>
				</div>

				<section className="other-products">
					<SectionTextDecor text='Một số sản phẩm khác' />
					<Devider />
					<div className="list">
						{repeatProductDisplays(otherProducts)}
					</div>
				</section>

				{/* Admin Split View Logic */}
				{user?.role === 'Admin' ? (
					<>
						{/* 1. Hidden Reviews (Only if there are any, or always show section for clarity?) -> Only if there are any makes sense, but user asked to allow seeing hidden. */}
						{ratings.filter(r => !r.state).length > 0 && (
							<section id='hidden-rating' className="user-rating mb-8 opacity-90 grayscale-[30%]">
								<SectionTextDecor text='Đánh giá bị ẩn' />
								<div className="bg-red-50 p-4 rounded-xl border border-red-100">
									<RatingSection
										ratings={ratings.filter(r => !r.state)}
										isAdmin={true}
										onToggleRefresh={async () => {
											const id = searchParams.get('id');
											if (id) {
												const ratingResult = await fetchProductRatings(id);
												if (ratingResult) setRatings(ratingResult.ratings || []);
											}
										}}
									/>
								</div>
							</section>
						)}

						{/* 2. Visible Reviews */}
						<section id='user-rating' className="user-rating">
							<SectionTextDecor text='Đánh giá' />
							<RatingSection
								ratings={ratings.filter(r => r.state)}
								isAdmin={true}
								onToggleRefresh={async () => {
									const id = searchParams.get('id');
									if (id) {
										const ratingResult = await fetchProductRatings(id);
										if (ratingResult) setRatings(ratingResult.ratings || []);
									}
								}}
							/>
						</section>
					</>
				) : (
					/* Regular User View (Visible Only) */
					<section id='user-rating' className="user-rating">
						<SectionTextDecor text='Đánh giá' />
						<RatingSection ratings={ratings} />
					</section>
				)}

				<NewsSection />
			</div>

		</div>
	)
}
