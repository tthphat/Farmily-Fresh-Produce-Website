import React from 'react'
import '../style/NewsFrame.css'

export default function NewsFrame({newsImage, newsTitle, newsAuthor, postedDate}) {
	return (
		<div className='NF-container'>
			<img src={newsImage} alt='News'></img>

			<div className="NF-content">
				<h5 className='line-clamp-2'>{newsTitle}</h5>
				<p>By: {newsAuthor}</p>
				<p>Posted on: {postedDate}</p>
			</div>
		</div>
	)
}
