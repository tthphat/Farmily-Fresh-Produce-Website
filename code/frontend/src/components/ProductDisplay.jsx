import React, { useEffect, useState } from 'react'
import '../style/ProductDisplay.css'
import QuantityStepper from './QuantityStepper'
import { addFavorite, removeFavorite } from '@/services/user'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'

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

export default function ProductDisplay({ type, productId, productName, productImage, newPrice = 0, price, unit, unitAmount, ratingScore, ratingCount, buyingCount, customerCount }) {

	const [isFavorite, setIsFavorite] = useState(false);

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
			unit,
			unitamount: unitAmount,
		});
	}, [productId, productName, productImage, newPrice, price, unit, unitAmount]);

	const handleFavoriteClick = async (e) => {
		e.preventDefault();
		e.stopPropagation();
		if (!productId) return;
		try {
			const result = await addFavorite(productId);
			if (result?.alreadyExists) {
				alert(result.message || 'Sản phẩm đã ở trong danh sách yêu thích');
			} else {
				setIsFavorite(true);
				alert('Đã thêm sản phẩm vào yêu thích');
			}
		} catch (err) {
			// Lỗi khác (mất mạng, server lỗi, chưa đăng nhập, ...)
			console.warn('Thêm yêu thích thất bại', err);
			alert(err.message || 'Không thể thêm sản phẩm vào yêu thích');
		}
	};

	const handleRemoveFavoriteClick = async (e) => {
		e.preventDefault();
		e.stopPropagation();
		if (!productId) return;
		try {
			const result = await removeFavorite(productId);
			if (result) {
				alert('Đã xóa sản phẩm khỏi yêu thích');
			}
			// Reload trang sau khi xóa
			window.location.reload();
		} catch (err) {
			// Lỗi khác (mất mạng, server lỗi, chưa đăng nhập, ...)
			console.warn('Xóa yêu thích thất bại', err);
			alert(err.message || 'Không thể xóa sản phẩm khỏi yêu thích');
		}
	};

	// Thêm sản phẩm vào giỏ hàng
	const { addToCart } = useCart();
	const handleAddToCart = (e) => {
		e.preventDefault();
		e.stopPropagation();
		if (product) {
			addToCart(product, 1);
			alert('Đã thêm sản phẩm vào giỏ hàng!');
		}
	};

	if (type === 'food-frame') {
		return (
			<Link 
				className="PD-container"
				href={`/product/product-detail?id=${productId}`}
			>
				<img src={productImage} alt='Red Apple'></img>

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
				className="PD-container2 overflow-hidden"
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
			<div className="PD-container4">
				<div className="time-banner">
					10-11-2025 → 20-11-2025
				</div>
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
			</div>
		)
	}
}
