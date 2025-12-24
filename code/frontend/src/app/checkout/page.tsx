import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CheckoutPage from '@/components/checkout/CheckoutPage';

export default function Checkout() {
	return (
		<div>
			<Header />
			<CheckoutPage />
			<Footer />
		</div>
	);
}
