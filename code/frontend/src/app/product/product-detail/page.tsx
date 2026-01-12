import React from 'react';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import ProductDetail from '@/components/product/product-detail/ProductDetail'
export default function Home() {

	return (
		<div>
			<Header />
			<ProductDetail/>
			<Footer />
		</div>
	);
}