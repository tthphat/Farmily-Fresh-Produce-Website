import React from 'react'
import NewsDetail from '@/components/news/new-detail/NewsDetail'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function page({params} : {params: {id: number}}) {
	return (
		<div className="">
			<Header />
			<NewsDetail id={params.id}/>
			<Footer />
		</div>
	)
}
