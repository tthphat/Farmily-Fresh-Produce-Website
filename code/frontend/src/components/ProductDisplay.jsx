import React from 'react'
import '../style/ProductDisplay.css'
import QuantityStepper from './QuantityStepper'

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

export default function ProductDisplay({ type, productName, productImage, newPrice = 0, price, unit, unitAmount, ratingScore, ratingCount, buyingCount, customerCount }) {

	if (type === 'food-frame') {
		return (
			<div className="PD-container">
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
							<i className="bi bi-cart2"></i>
							<i className="bi bi-heart"></i>
						</div>
					</div>
				</div>
			</div>
		)
	}
	if (type === 'favorite-food') {
		return (
			<div className="PD-container2 overflow-hidden">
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
						<i className="bi bi-cart2"></i>
						<i className="bi bi-heart"></i>
					</div>
				</div>
			</div>
		)
	}
	if (type === 'food-cart') {
		return (
			<div className="PD-container2 overflow-hidden">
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
			</div>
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
