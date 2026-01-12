import React from 'react'
import '@/style/SectionTextDecor.css'

export default function SectionTextDecor({text}) {
	return (
		<div className='STD-container'>
			<i className="bi bi-leaf-fill"></i>
			<span> {text}</span>
		</div>
	)
}
