import React from 'react';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Product from '@/components/product/Product';
export default function Home() {

	return (
		<div>
			<Header />
			<Product/>
			<Footer />
		</div>
	);
}