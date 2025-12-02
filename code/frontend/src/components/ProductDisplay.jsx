import React from 'react'
import '../style/ProductDisplay.css'
import QuantityStepper from './QuantityStepper'

const productImage = '/images/RedApple.jpg'
const price = '50.000'
const newPrice = '100.000'
const unit = 'kg'
const unitAmount = 1

const ratingScore = 4.5
const ratingCount = 110
const buyingCount = 1100

const customerCount = 1

export default function ProductDisplay({type}) {
	if(type === 'food-frame') {
		return (
			<div className="PD-container">
				<img src={productImage} alt='Red Apple'></img>

				<div className="PD-information">
					<div className="PD-title">
						<h5 className='title line-clamp-2 overflow-hidden'>Táo đỏ</h5>
						<p className='price'>{price}đ / {unitAmount} {unit}</p>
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
						<h5 className='title line-clamp-1'>Táo đỏ</h5>
						<p className='price'>{price}đ / {unitAmount} {unit}</p>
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
						<h5 className='title line-clamp-1'>Táo đỏ</h5>
						<p className='price'>{price}đ / {unitAmount} {unit}</p>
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
}
