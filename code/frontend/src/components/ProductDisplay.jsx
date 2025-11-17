import React from 'react'
import '../style/ProductDisplay.css'

const productImage = '/images/RedApple.jpg'
const price = 50000
const unit = 'kg'
const unitAmount = 1

const ratingScore = 4.5
const ratingCount = 110
const buyingCount = 1100

export default function ProductDisplay() {
	return (
		<div className="PDcontainer">
			<img src={productImage} alt='Red Apple'></img>

			<div className="PD-left-text">
				<div className="PD-title">
					<p>Táo đỏ</p>
					<p>{price}đ / {unitAmount} {unit}</p>
				</div>

				<div className="PD-rating">
					<i className="bi bi-star-fill"></i>
					<span>{ratingScore} ({ratingCount})</span>
				</div>

				<p>Lượt mua: {buyingCount}</p>
			</div>

			<div className="PD-right-icons">
				<i className="bi bi-cart2"></i>
				<i className="bi bi-heart"></i>
			</div>
			
		</div>
	)
}