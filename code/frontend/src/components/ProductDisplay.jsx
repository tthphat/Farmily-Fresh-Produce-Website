import React, { useEffect, useState } from 'react'
import '../style/ProductDisplay.css'
import QuantityStepper from './QuantityStepper'
import { addFavorite, removeFavorite, fetchFavorite } from '@/services/user'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

// Simple in-memory cache để không gọi API yêu thích cho từng sản phẩm
let favoriteIdSet = null; // Set các productId đã yêu thích
let favoriteLoadingPromise = null;

async function loadFavoriteIdsOnce() {
	// Nếu đã có cache thì dùng luôn
	if (favoriteIdSet) return favoriteIdSet;
	// Nếu đang có request đang chạy, dùng lại promise đó
	if (favoriteLoadingPromise) return favoriteLoadingPromise;

	favoriteLoadingPromise = (async () => {
		try {
			const res = await fetchFavorite(1, 100);
			const list = Array.isArray(res?.data) ? res.data : (Array.isArray(res) ? res : []);
			favoriteIdSet = new Set(
				list.map((fav) => fav.productid || fav.product?.productid || fav.product_id)
			);
			return favoriteIdSet;
		} catch (err) {
			console.warn('Không tải được danh sách yêu thích', err);
			favoriteIdSet = new Set();
			return favoriteIdSet;
		} finally {
			favoriteLoadingPromise = null;
		}
	})();

	return favoriteLoadingPromise;
}

// Reusable price display component
export function getRightPrice({ newPrice = 0, price, unitAmount, unit }) {
	const formatPrice = (p) => (typeof p === 'number' ? p.toLocaleString('vi-VN') : p);
	if (newPrice > 0) {
		return (
			<div className='PD-price'>
				<span className='line-through old-price'>{formatPrice(price)}đ</span>
				<span>{formatPrice(newPrice)}đ / {unitAmount} {unit}</span>
			</div>
		)
	}
	return (
		<p className='PD-price'>{formatPrice(price)}đ / {unitAmount} {unit}</p>
	)
}

export default function ProductDisplay({ type, productId, productName, productImage, newPrice = 0, price, unit, unitAmount, ratingScore, ratingCount, buyingCount, customerCount, storage = 1, className = "" }) {

	const [isFavorite, setIsFavorite] = useState(false);
	const { user } = useAuth();
	const router = useRouter();

	// Lập thông tin sản phẩm để thêm vào giỏ hàng
	const [product, setProduct] = useState(null);
	useEffect(() => {
		if (!productId) {
			setProduct(null);
			return;
		}

		setProduct({
			productid: productId,
			productname: productName,
			productimage: productImage,
			// Ưu tiên giá khuyến mãi nếu có, không thì dùng price gốc
			priceperunit: newPrice > 0 ? newPrice : price,
			unit: unit,
			unitamount: unitAmount,
			storage: storage
		});
	}, [productId, productName, productImage, newPrice, price, unit, unitAmount, storage]);

	// Kiểm tra sản phẩm này có trong danh sách yêu thích ban đầu không
	useEffect(() => {
		if (!user || !productId) {
			setIsFavorite(false);
			return;
		}

		let isMounted = true;
		const checkFavorite = async () => {
			const idSet = await loadFavoriteIdsOnce();
			if (!isMounted) return;
			setIsFavorite(idSet.has(productId));
		};

		checkFavorite();

		return () => {
			isMounted = false;
		};
	}, [user, productId]);

	const handleFavoriteClick = async (e) => {
		e.preventDefault();
		e.stopPropagation();
		if (!user) {
			router.push('/login');
			return;
		}
		if (!productId) return;
		try {
			const result = await addFavorite(productId);
			if (result?.alreadyExists) {
				toast.info('Sản phẩm đã ở trong danh sách yêu thích');
			} else {
				setIsFavorite(true);
				// Cập nhật cache để các component khác đồng bộ
				if (!favoriteIdSet) favoriteIdSet = new Set();
				favoriteIdSet.add(productId);
				toast.success('Đã thêm sản phẩm vào yêu thích');
			}
		} catch (err) {
			// Lỗi khác (mất mạng, server lỗi, chưa đăng nhập, ...)
			console.warn('Thêm yêu thích thất bại', err);
			toast.error(err.message || 'Không thể thêm sản phẩm vào yêu thích');
		}
	};

	const handleRemoveFavoriteClick = async (e) => {
		e.preventDefault();
		e.stopPropagation();
		if (!productId) return;
		try {
			const result = await removeFavorite(productId);
			if (result) {
				toast.success('Đã xóa sản phẩm khỏi yêu thích');
				setIsFavorite(false);
				if (favoriteIdSet) {
					favoriteIdSet.delete(productId);
				}
			}
			// Reload trang sau khi xóa
			setTimeout(() => window.location.reload(), 1000);
		} catch (err) {
			// Lỗi khác (mất mạng, server lỗi, chưa đăng nhập, ...)
			console.warn('Xóa yêu thích thất bại', err);
			toast.error(err.message || 'Không thể xóa sản phẩm khỏi yêu thích');
		}
	};

	// Thêm sản phẩm vào giỏ hàng
	const { addToCart, cartItems } = useCart();
	const handleAddToCart = (e) => {
		e.preventDefault();
		e.stopPropagation();
		if (!user) {
			router.push('/login');
			return;
		}
		if (!product) return;

		// Kiểm tra sản phẩm đã tồn tại trong giỏ chưa
		const exists = cartItems.some((item) => {
			const id = item.product.productid || item.product._id || item.product.id;
			return id === product.productid;
		});

		if (exists) {
			toast.success('Sản phẩm đã được thêm vào giỏ hàng trước đó');
			return;
		}

		addToCart(product, 1);
		toast.success('Đã thêm sản phẩm vào giỏ hàng!');
	};

	if (type === 'food-frame') {
		return (
			<Link
				className={`PD-container ${className}`}
				href={`/product/product-detail?id=${productId}`}
			>
				<img src={productImage} alt='Product picture'></img>

				<div className="PD-information">
					<div className="PD-title">
						<h5 className='title line-clamp-2 overflow-hidden'>{productName}</h5>
						{getRightPrice({ newPrice, price, unitAmount, unit })}
					</div>

					<div className="PD-description">
						<div className="PD-text">
							<div className="PD-rating">
								<i className="bi bi-star-fill"></i>
								<span> {ratingScore} ({ratingCount} đánh giá)</span>
							</div>

							<p>Lượt mua: {buyingCount}</p>
						</div>

						<div className="PD-icons">
							<i
								className="bi bi-cart2"
								onClick={handleAddToCart}
							></i>
							<i
								className={isFavorite ? "bi bi-heart-fill text-red-400" : "bi bi-heart"}
								onClick={handleFavoriteClick}
							></i>
						</div>
					</div>
				</div>
			</Link>
		)
	}
	if (type === 'favorite-food') {
		return (
			<Link
				className={`PD-container2 overflow-hidden ${className}`}
				href={`/product/product-detail?id=${productId}`}
			>
				<img src={productImage} alt='Red Apple'></img>

				<div className="PD-information">
					<div className="PD-title">
						<h5 className='title line-clamp-1'>{productName}</h5>
						{getRightPrice({ newPrice, price, unitAmount, unit })}
					</div>

					<div className="PD-rating">
						<i className="bi bi-star-fill"></i>
						<span> {ratingScore} ({ratingCount} đánh giá)</span>
					</div>

					<p>Lượt mua: {buyingCount}</p>

					<div className="PD-icons2 ">
						<i
							className="bi bi-cart2"
							onClick={handleAddToCart}
						></i>
						<i
							className={"bi bi-heartbreak"}
							onClick={handleRemoveFavoriteClick}
						></i>
					</div>
				</div>
			</Link>
		)
	}
	if (type === 'food-cart') {
		return (
			<Link
				className="PD-container2 overflow-hidden"
				href={`/product/product-detail?id=${productId}`}
			>
				<img src={productImage} alt='Red Apple'></img>

				<div className="PD-information">
					<div className="PD-title">
						<h5 className='title line-clamp-1'>{productName}</h5>
						{getRightPrice({ newPrice, price, unitAmount, unit })}
					</div>

					<p>Mua: <span className='text-green-500'>{customerCount * unitAmount}</span> {unit}</p>
					<div className="PD-user-control">
						<QuantityStepper />
						<i className="bi bi-cart-x"></i>
					</div>
				</div>
			</Link>
		)
	}
	if (type === 'combo') {
		return (
			<Link
				href={`/product/product-detail?id=${productId}`}
				className="PD-container4"
			>
				{/* <div className="time-banner">
					10-11-2025 → 20-11-2025
				</div> */}
				<img src={productImage} alt='Red Apple'></img>

				<div className="PD-information">
					<div className="PD-title4">
						<h5 className='title line-clamp-2 overflow-hidden'>{productName}</h5>
						{getRightPrice({ newPrice, price, unitAmount, unit })}
					</div>

					<div className="PD-description">
						<div className="PD-text">
							<div className="PD-rating">
								<i className="bi bi-star-fill"></i>
								<span> {ratingScore} ({ratingCount} đánh giá)</span>
							</div>

							<p>Lượt mua: {buyingCount}</p>
						</div>

						<div className="PD-icons4">
							<i className="bi bi-cart2"></i>
						</div>
					</div>
				</div>
			</Link>
		)
	}
}
