import React from 'react'
import '../style/QuantityStepper.css'

export default function QuantityStepper({ number, onIncrease, onDecrease }) {
	return (
		<div className='QS-container'>
			<div className="QS-decrease" onClick={onDecrease} style={{ cursor: 'pointer' }}>
				<i className="bi bi-dash-lg"></i>
			</div>
			<div className="QS-number">
				<p>{number}</p>
			</div>
			<div className="QS-increase" onClick={onIncrease} style={{ cursor: 'pointer' }}>
				<i className="bi bi-plus-lg"></i>
			</div>
		</div>
	)
}
