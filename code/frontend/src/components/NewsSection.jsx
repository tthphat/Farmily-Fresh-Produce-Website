'use client'
import React, { useState, useEffect } from 'react'
import '@/style/NewsSection.css'
import NewsFrame from './NewsFrame'
import SectionTextDecor from './SectionTextDecor'
import Link from 'next/link'
import Loading from './Loading'

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000/api";

export default function NewsSection() {
	const [latestNews, setLatestNews] = useState([]);

	useEffect(() => {
		async function fetchLastest3News() {
			try {
				const res = await fetch(`${BASE_URL}/news/latest3`);
				if (!res.ok) {
					throw new Error(`HTTP error ${res.status}`);
				}
				const json = await res.json();
				if (json.success)
					setLatestNews(json.data);
				else throw new Error(json.message || "Fetch latest news failed");
			}
			catch (error) {
				console.error("Error fetching latest news:", error);
			}
		}
		fetchLastest3News();
	}, []);

	if(!latestNews) {
		return (<Loading />);
	}
	if(latestNews.length <= 0) {
		return (<p>Không có bản tin cho ngày hôm nay</p>)
	}
	
	return (
		<section className="P-news">
			<SectionTextDecor text='Bản tin nông trại'/>
			<div className="P-news-info">
				<NewsFrame newsID={latestNews[0]?.newsid} newsImage={latestNews[0]?.newsimage} newsTitle={latestNews[0].newstitle} newsAuthor={latestNews[0].newsauthor} postedDate={latestNews[0].posteddate}/>
				<NewsFrame newsID={latestNews[1]?.newsid} newsImage={latestNews[1]?.newsimage} newsTitle={latestNews[1].newstitle} newsAuthor={latestNews[1].newsauthor} postedDate={latestNews[1].posteddate}/>
				<NewsFrame newsID={latestNews[2]?.newsid} newsImage={latestNews[2]?.newsimage} newsTitle={latestNews[2].newstitle} newsAuthor={latestNews[2].newsauthor} postedDate={latestNews[2].posteddate}/>
			</div>
			<Link href='/news' id="greenButtonDecor" className='button'>Xem thêm</Link>
		</section> 
	)
}