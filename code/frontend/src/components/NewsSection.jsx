import React from 'react'
import '@/style/NewsSection.css'
import NewsFrame from './NewsFrame'
import SectionTextDecor from './SectionTextDecor'
import Link from 'next/link'

// news data (temporary)
const newsImg = '/images/News1.png'
const newsTitle = 'Building Killer Robots Game Sehavior iOS With Fuzzy'
const newsAuthor = 'monalisa'
const postedDate = '12/08/2023'

export default function NewsSection() {
	return (
		<section className="P-news">
			<SectionTextDecor text='Bản tin nông trại'/>
			<div className="P-news-info">
				<NewsFrame newsImage={newsImg} newsTitle={newsTitle} newsAuthor={newsAuthor} postedDate={postedDate}/>
				<NewsFrame newsImage={newsImg} newsTitle={newsTitle} newsAuthor={newsAuthor} postedDate={postedDate}/>
				<NewsFrame newsImage={newsImg} newsTitle={newsTitle} newsAuthor={newsAuthor} postedDate={postedDate}/>
			</div>
			<Link href='/news' id="greenButtonDecor" className='button'>Xem thêm</Link>
		</section> 
	)
}
