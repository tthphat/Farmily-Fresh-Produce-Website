import React from 'react'
import '../style/QuantityStepper.css'

export default function QuantityStepper({number}) {
	return (
		<div className='QS-container'>
			<div className="QS-increase">
				<i className="bi bi-plus-lg"></i>
			</div>
			<div className="QS-number">
				<p>{number}</p>
			</div>
			<div className="QS-decrease">
				<i className="bi bi-dash-lg"></i>
			</div>
		</div>
	)
}
