import React from 'react'
import '@/style/NewsSection.css'
import NewsFrame from './NewsFrame'
import SectionTextDecor from './SectionTextDecor'
import Link from 'next/link'



export default function NewsSection({newsTitle, newsAuthor, postedDate, newsImg}) {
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