import React from 'react'
import Link from 'next/link'
import '../style/NewsFrame.css'

export default function NewsFrame({newsID, newsImage, newsTitle, newsAuthor, postedDate}) {
	return (
		<Link href={`/news/${newsID}`} className='NF-container'>
			<img src={newsImage} alt='News'></img>

			<div className="NF-content">
				<h5 className='line-clamp-2'>{newsTitle}</h5>
				<p>By: {newsAuthor}</p>
				<p>Posted on: {postedDate}</p>
			</div>
		</Link>
	)
}
