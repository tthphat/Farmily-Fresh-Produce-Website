'use client'
import React from 'react'
import Devider from '../Devider'
import '@/style/Home/Home.css'
import NewsSection from '../NewsSection'
import Introduction from './Introduction.jsx'
import SectionTextDecor from '../SectionTextDecor'
import HomeProduct from './HomeProduct'

function featureCreate({key, featImg, featText}) {
	return (
		<div key={key} className='HomeIntro-feature'>
			<div className="img-cover">
				<img src={featImg} alt="Feature" />
			</div>
			<p>{featText}</p>
		</div>
	)
}

const featuresData = [
	{
		key: 1,
		featImg: '/images/home/flower.png',
		featText: 'Tươi sạch'
	},
	{
		key: 2,
		featImg: '/images/home/plant.png',
		featText: 'Hữu cơ'
	},
	{
		key: 3,
		featImg: '/images/home/flower-rose.png',
		featText: 'Chất lượng'
	},
	{
		key: 4,
		featImg: '/images/home/sprout.png',
		featText: 'Tự nhiên'
	}
];

export default function Home() {
	return (
		<div className="Home-container">
			<section className="Home-introduction">
				<Introduction />
				<div className="Home-features">
					{featuresData.map((item) => {
						return (featureCreate({key: item.key, featImg: item.featImg, featText: item.featText}))
					})}
				</div>
			</section>
			
			<section className="Home-high-rating" id='home-products'>
				<SectionTextDecor text='Các mặt hàng đánh giá cao' />
				<HomeProduct type="highest" />
			</section>
			<Devider />
			<section className="Home-newest">
				<SectionTextDecor text='Các mặt hàng mới nhất' />
				<HomeProduct type="newest"/>
			</section>
			<NewsSection />
		</div>
	)
}
