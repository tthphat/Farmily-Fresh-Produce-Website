import React from 'react'
import Link from 'next/link'
import '@/style/PageIntro.css'

// use public/ images with absolute paths so they work on all routes
const carrot = '/images/carrot.png'
const carbage = '/images/carbage.png'

export default function PageIntro({ text }) {
	return (
		<div className='PI-container'>
			<div className="images">
				<img src={carrot} alt="carrot" />
				<img src={carbage} alt="carbage" />
			</div>
			<div className="texts">
				<h2>{text}</h2>
				<Link className='text-2' href='/'>Quay về trang chủ</Link>
			</div>
		</div>
	)
}
