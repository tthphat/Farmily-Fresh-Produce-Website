import React from 'react'
import '../style/PageNumber.css'

function createNumber(currentNum, maxNum) {
	const pageNumbers = () => {
		const numbers = [];
		let tmp = currentNum;
		let count = 1;
		let maxFlag = false;
		// down numbers
		while(count <= 2 && tmp - count >= 1) {
			numbers.push(<p>{tmp - (3 - count)}</p>)
			count += 1;
		}
		numbers.push(<h5>{tmp}</h5>);
		// up numbers
		count = 1;
		while(count <= 2 && tmp + count < maxNum) {
			if(tmp + count + 1 === maxNum) {
				maxFlag = true;
			}
			numbers.push(<p>{tmp + count}</p>)
			count += 1;
		}
		if(maxFlag) {
			numbers.push(<p>{maxNum}</p>)
		}
		else {
			numbers.push(<p>. . .</p>);
			numbers.push(<p>{maxNum}</p>);
		}

		return numbers;
	}
	return (
		<div className='PN-pagelist'>
			{pageNumbers()}
		</div>
	)
}

const minNum = 3;
const maxNum = 10;

export default function PageNumber() {
	return (
		<div className='PN-container'>
			<i class="bi bi-skip-backward-fill"></i>
			<i class="bi bi-caret-left-fill"></i>
			{createNumber(minNum, maxNum)}
			<i class="bi bi-caret-right-fill"></i>
			<i class="bi bi-skip-forward-fill"></i>
		</div>
	)
}
