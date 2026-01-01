import React from 'react'
import NewsSelection from '@/components/news/NewsSelection'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function page() {
	return (
		<div>
			<Header />
			<NewsSelection />
			<Footer />
		</div>
	)
}
