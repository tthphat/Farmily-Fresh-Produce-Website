import React from 'react'
import '../style/QuantityStepper.css'

export default function QuantityStepper({ number, onIncrease, onDecrease }) {
	let finalNumber = parseInt(number, 10);
	if(number <= 0) {
		finalNumber = 1;
	}

	return (
		<div className='QS-container'>
			<div className="QS-decrease" onClick={onDecrease} style={{ cursor: 'pointer' }}>
				<i className="bi bi-dash-lg"></i>
			</div>
			<div className="QS-number">
				<p>{finalNumber}</p>
			</div>
			<div className="QS-increase" onClick={onIncrease} style={{ cursor: 'pointer' }}>
				<i className="bi bi-plus-lg"></i>
			</div>
		</div>
	)
}
