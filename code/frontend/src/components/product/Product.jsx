'use client'
import React, { useState } from 'react'
import '@/style/product/Product.css'
import Devider from '../Devider'
import PageIntro from '../PageIntro'
import SectionTextDecor from '../SectionTextDecor'
import ProductDisplay from '../ProductDisplay'
import PageNumber from '../PageNumber'
import NewsSection from '../NewsSection'

// product data (temporary)
const productImage = '/images/RedApple.jpg'
const productName = 'Táo đỏ'
const price = 50000
const newPrice = 0
const unit = 'kg'
const unitAmount = 1

const ratingScore = 4.5
const ratingCount = 110
const buyingCount = 1100

const customerCount = 1

export function repeatProductDisplays({n, productName, productImage, price, newPrice, unit, unitAmount, ratingScore, ratingCount, buyingCount, customerCount}) {
	const items = [];
	for (let i = 0; i < n; i++) {
		items.push(
			<ProductDisplay
				key={i}
				type='food-frame'
				productName={productName}
				productImage={productImage}
				price={price}
				newPrice={newPrice}
				unit={unit}
				unitAmount={unitAmount}
				ratingScore={ratingScore}
				ratingCount={ratingCount}
				buyingCount={buyingCount}
				customerCount={customerCount}
			/>
		)
	}
	return items;
}

export default function Product() {
	const [currentProductPage, setCurrentProductPage] = useState(1);
	const [currentComboPage, setCurrentComboPage] = useState(1);
	const [openMenu, setOpenMenu] = useState(null);

	const handleProductChange = (page) => {
		setCurrentProductPage(page);
	};

	const handleComboChange = (page) => {
		setCurrentComboPage(page);
	};

	const handleToggleArrange = () => {
		if(openMenu === 'sort') {
			setOpenMenu('arrange');
			return;
		}
		setOpenMenu(prev => (prev === 'arrange' ? null : 'arrange'));
	};

	const handleToggleSort = () => {
		if(openMenu === 'arrange') {
			setOpenMenu('sort');
			return;
		}
		setOpenMenu(prev => (prev === 'sort' ? null : 'sort'));
	};

	return (
		<div className='P-page'>
			<PageIntro text='Cửa hàng sản phẩm'/>
			<div className='P-container'>
				<section className="P-product">
					<SectionTextDecor text='Các mặt hàng'/>
					
					<div className="P-filters">
						<div className="searching">
							<input type="text" className="search-bar" name="search-input" placeholder="Tìm kiếm..." aria-label="Search Bar" />
							<button className="search-icon">
								<i className="bi bi-search"></i>
							</button>
						</div>

						<div className="sorting">
							<button
								className="arrange"
								type="button"
								onClick={handleToggleArrange}
							>
								Phân loại <i className="bi bi-circle-square"></i>
							</button>
							{openMenu === 'arrange' && (
								<div className="arrange-dropdown">
									<button type="button" className="item">Trái cây</button> <hr/>
									<button type="button" className="item">Rau củ</button> <hr/>
									<button type="button" className="item">Chế biến</button> <hr/>
									<button type="button" className="item">Thịt / Cá</button> <hr/>
									<button type="button" className="item">Đồ uống</button>
								</div>
							)}

							<p 
								className="sort"
								type="button"
								onClick={handleToggleSort}
							>Sắp xếp <i className="bi bi-sort-down"></i></p>
							{openMenu === 'sort' && (
								<div className="sort-dropdown">
									<button type="button" className="item">Phổ biến</button> <hr/>
									<button type="button" className="item">Mới nhất</button> <hr/>
									<button type="button" className="item">Giá giảm dần</button> <hr/>
									<button type="button" className="item">Giá tăng dần</button> <hr/>
									<button type="button" className="item">Đánh giá giảm dần</button> <hr/>
									<button type="button" className="item">Đánh giá tăng dần</button>
								</div>
							)}
						</div>
					</div>

					<div className="P-products-list">
						{repeatProductDisplays({
							n: 8,
							productName,
							productImage,
							price,
							newPrice,
							unit,
							unitAmount,
							ratingScore,
							ratingCount,
							buyingCount,
							customerCount
						})}
					</div>

					<PageNumber 
						currentPage={currentProductPage} 
						totalPages={10} 
						onPageChange={handleProductChange} 
					/>
				</section>
				
				<section className="P-combo">
					<SectionTextDecor text='Combo mặt hàng'/>
					<div className="P-filters">
						<div className="searching">
							<input type="text" className="search-bar" name="search-input" placeholder="Tìm kiếm..." aria-label="Search Bar" />
							<button className="search-icon">
								<i className="bi bi-search"></i>
							</button>
						</div>

						<div className="sorting">
							<button
								className="arrange"
								type="button"
								onClick={handleToggleArrange}
							>
								Phân loại <i className="bi bi-circle-square"></i>
							</button>
							{openMenu === 'arrange' && (
								<div className="arrange-dropdown">
									<button type="button" className="arrange-item">Trái cây</button> <hr/>
									<button type="button" className="arrange-item">Rau củ</button> <hr/>
									<button type="button" className="arrange-item">Chế biến</button> <hr/>
									<button type="button" className="arrange-item">Thịt / Cá</button> <hr/>
									<button type="button" className="arrange-item">Đồ uống</button>
								</div>
							)}

							<p 
								className="sort"
								type="button"
								onClick={handleToggleSort}
							>Sắp xếp <i className="bi bi-sort-down"></i></p>
							{openMenu === 'sort' && (
								<div className="sort-dropdown">
									<button type="button" className="item">Phổ biến</button> <hr/>
									<button type="button" className="item">Mới nhất</button> <hr/>
									<button type="button" className="item">Giá giảm dần</button> <hr/>
									<button type="button" className="item">Giá tăng dần</button> <hr/>
									<button type="button" className="item">Đánh giá giảm dần</button> <hr/>
									<button type="button" className="item">Đánh giá tăng dần</button>
								</div>
							)}
						</div>
					</div>
					
					<div className="P-combo-info">
						<ProductDisplay type='combo' productName={'Combo trái cây 1'} productImage={productImage} price={price} unit={unit} unitAmount={unitAmount} ratingScore={ratingScore} ratingCount={ratingCount} buyingCount={buyingCount} customerCount={customerCount}/>
						<ProductDisplay type='combo' productName={'Combo trái cây 1'} productImage={productImage} price={price} unit={unit} unitAmount={unitAmount} ratingScore={ratingScore} ratingCount={ratingCount} buyingCount={buyingCount} customerCount={customerCount}/>
						<ProductDisplay type='combo' productName={'Combo trái cây 1'} productImage={productImage} price={price} unit={unit} unitAmount={unitAmount} ratingScore={ratingScore} ratingCount={ratingCount} buyingCount={buyingCount} customerCount={customerCount}/>
					</div>
				<PageNumber
					currentPage={currentComboPage}
					totalPages={2} 
					onPageChange={handleComboChange} 
				/>
				</section>

				<Devider />

				<NewsSection />
			</div>
		</div>
		
	)
}