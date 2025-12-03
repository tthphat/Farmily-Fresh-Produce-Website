import React from 'react'
import '../style/NewsFrame.css'

const newsImg = './images/News1.png'
const newsTitle = 'Building Killer Robots Game Sehavior iOS With Fuzzy'
const newsAuthor = 'monalisa'
const postedDate = '12/08/2023'

export default function NewsFrame() {
	return (
		<div className='NF-container'>
			<img src={newsImg} alt='News'></img>

			<div className="NF-content">
				<h5 className='line-clamp-2'>{newsTitle}</h5>
				<p>By: {newsAuthor}</p>
				<p>Posted on: {postedDate}</p>
			</div>
		</div>
	)
}
