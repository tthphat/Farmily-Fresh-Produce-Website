'use client'
import React, { useState, useEffect } from 'react'
import ProductDisplay from '../ProductDisplay'
import Loading from '../Loading'
import Link from 'next/link'
import '@/style/Home/HomeProduct.css'
import { fetchHighestRatedProducts, fetchNewestProducts } from '@/services/product'

const fruitBagImage = '/images/home/fruit-bag.png'

function renderProductDisplay(product) {
	return (
		<ProductDisplay
			type='food-frame'
			key={product.productid}
			productId={product.productid}
			productName={product.productname}
			productImage={product.productimage}
			newPrice={0}
			price={product.priceperunit}
			unit={product.unit}
			unitAmount={product.unitamount}
			storage={product.storage}
			ratingScore={Math.floor(product.rate * 10) / 10}
			ratingCount={product.rate_count}
			buyingCount={product.purchases}
			customerCount={0}
		/>
	)
}

export default function HomeProduct({ type }) { //Highest / Newest
	const [product, setProduct] = useState(null);

	useEffect(() => {
		async function getHighestRatedProducts() {
			try {
				const json = await fetchHighestRatedProducts(8);
				if (json.success) {
					setProduct(json.data);
				}
			}
			catch (error) {
				console.error("Lỗi khi lấy sản phẩm:", error);
			}
		}

		async function getLimitedNewsProducts() {
			try {
				const json = await fetchNewestProducts(8);
				if (json.success) {
					setProduct(json.data);
				}
			}
			catch (error) {
				console.error("Lỗi khi lấy sản phẩm:", error);
			}
		}
		if (type === 'highest') {
			getHighestRatedProducts();
		}
		if (type === 'newest') {
			getLimitedNewsProducts();
		}
	}, [type]);

	if (product === null) {
		return (<Loading />)
	}

	return (
		<div className={type === 'highest' ? "HomeP-container" : "HomeP-container-flipped"}>
			<div className={type === 'highest' ? "HomeP-background" : "HomeP-background-flipped"}>
				<div>
					{type === 'highest'
						? <p className="text">Các mặt hàng đang <br />bán chạy trên website</p>
						: <p className="text">Trái cây mới nhập <br /> 100% tự nhiên</p>}
					<Link href="/product"><button>Mua ngay</button></Link>
				</div>
				<img src={fruitBagImage} alt="fruit bag" />
			</div>
			<div className="HomeP-list">
				{product.length === 0
					? <p>Hiện tại chưa có sản phẩm ...</p>
					: product.map((item) => renderProductDisplay(item))}
			</div>
		</div>
	)
}
