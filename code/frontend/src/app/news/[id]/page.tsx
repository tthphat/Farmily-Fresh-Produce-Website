import React from 'react'
import NewsDetail from '@/components/news/new-detail/NewsDetail'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default async function page({ params }: { params: Promise<{ id: string }> }) {
	const { id } = await params;
	return (
		<div className="">
			<Header />
			<NewsDetail id={id} />
			<Footer />
		</div>
	)
}
