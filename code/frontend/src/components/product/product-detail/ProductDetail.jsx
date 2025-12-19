'use client'
import React from 'react'
import '@/style/product/product-detail/ProductDetail.css'
import Devider from '@/components/Devider'
import PageIntro from '@/components/PageIntro'
import SectionTextDecor from '@/components/SectionTextDecor'
import NewsSection from '@/components/NewsSection'
import QuantityStepper from '@/components/QuantityStepper'
import Link from 'next/link'
import RatingSection from './RatingSection'

import { renderStars } from './RenderStars'
import { getRightPrice } from '@/components/ProductDisplay'
import { repeatProductDisplays } from '../Product'


// product data (temporary)
const productImage = '/images/RedApple.jpg'
const productName = 'Táo đỏ'
const productDescription = 'A wonderful serenity has taken possession of my entire soul, like these sweet mornings of spring which I enjoy with my whole heart. I am alone, and feel the charm of existence in this spot, which was created for the bliss of souls like mine. Lorem Ipsum chỉ đơn giản là một đoạn văn bản giả, được dùng vào việc trình bày và dàn trang phục vụ cho in ấn. Lorem Ipsum đã được sử dụng như một văn bản chuẩn cho ngành công nghiệp in ấn'
const price = 50000
const newPrice = 0
const unit = 'kg'
const unitAmount = 1

const ratingScore = 4.5
const ratingCount = 110
const buyingCount = 1100

const customerCount = 1

export default function ProductDetail() {
  return (
    <div className="PDetail-page">
      <PageIntro text='Chi tiết sản phẩm' />

			<div className="PDetail-container">
				<section className="PDetail-product-info">
					<img src={productImage} alt="product" />
					<div className="PDetail-text">
						<div className="product-title">
							<div className="title">
								<h5>Sản phẩm:</h5>
								<p>{productName}</p>
							</div>
							<div className="info">
								{getRightPrice({ price, unitAmount, unit })}
								<p>Lượt mua: {buyingCount}</p>
							</div>
						</div>

						<div className="buying-info">
							<p><span id='strong' className='mr-[10px]'>Số lượng cần mua:</span> {customerCount * unitAmount} {unit}</p>
							<QuantityStepper number={customerCount} />
							<div>
								<span id='strong' className='mr-[10px]'>Tổng tiền thanh toán:</span>
								<span className='total-cost'>{customerCount * (newPrice > 0 ? newPrice : price)}đ</span>
							</div>
						</div>

						<div className="rating-info">
							<p id='strong'>Đánh giá:</p>
							<div className="stars">
								{renderStars(ratingScore)}
								<span className='ml-[10px]'>{ratingScore}</span>
							</div>
							<p className='rating-score'>({ratingCount} lượt đánh giá) 
								<Link className='comment-anchor' href='#user-rating'>Xem chi tiết</Link>
							</p>
						</div>

						<div className="buttons">
							<button id="greenButtonDecor">Mua ngay</button>
							<button id="greenOutlineButtonDecor"><i className="bi bi-cart-plus"></i> Thêm vào giỏ hàng</button>
						</div>
					</div>
					
				</section>
				<div className="PDetail-description">
					<button className='AI-button'>
						<i className="bi bi-stars mr-[10px]"></i>
						Gợi ý món ăn từ AI
					</button>
					<SectionTextDecor text='Mô tả sản phẩm'/>
					<div className='description'>
						<p>{productDescription}</p>
					</div>
				</div>

				<section className="other-products">
					<SectionTextDecor text='Một số sản phẩm khác'/>
					<Devider />
					<div className="list">
						{repeatProductDisplays({
							n: 5, 
							productName, 
							productImage, 
							price, 
							newPrice, 
							unit, 
							unitAmount, 
							ratingScore, 
							ratingCount, 
							buyingCount, 
							customerCount})}
					</div>
				</section>

				<section id='user-rating' className="user-rating">
					<SectionTextDecor text='Đánh giá'/>
					<RatingSection />
				</section>

				<NewsSection />
			</div>
				
    </div>
  )
}
