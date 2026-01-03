'use client'
import React from 'react'
import Link from 'next/link'
import '@/style/Home/Introduction.css'

const introImage = '/images/home/intro-image.png';

export default function Introduction() {
	return (
		<div className="HomeIntro-container">
			<div className="HomeIntro-left">
				<img src={introImage} alt="Introduction" />
				<div className="HomeIntro-left-info">
					<h3>Farmily</h3>
					<div className="left-subtext">
						<p>Trang web chuyên sản phẩm <span className='@apply text-[color:var(--green)]'>nông sản sạch</span>.</p>
						<p>Đảm bảo <span className='@apply text-[color:var(--green)]'>100% tươi mới</span> mỗi ngày</p>
					</div>
					<p className='@apply text-[color:var(--word-gray)]' id='strong'>Purely fresh products for you</p>
					<button 
						onClick={() => {
							const el = document.getElementById('home-products');
							if(el && typeof el.scrollIntoView === 'function') {
								el.scrollIntoView({behavior: 'smooth'});
							}
						}}
						id='greenButtonDecor'
					>Khám phá</button>
				</div>
				
			</div>
			<div className="HomeIntro-right">
				<h3 className='@apply text-[color:var(--green)]'>Giảm giá 30%</h3>
				<div className="@apply text-[color:var(--word-gray)]">
					<p>Các mặt hàng trái cây</p>
					<p>Sự kiện CÓ HẠN</p>
				</div>
				<Link href="/product">
					<button>Mua ngay</button>
				</Link>
				
			</div>
		</div>
	)
}
