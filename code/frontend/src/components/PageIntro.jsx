import React from 'react'
import Link from 'next/link';
import '../style/PageIntro.css';

const introCarrot = './images/PageIntroCarrot.png';
const introCarbage = './images/PageIntroCarbage.png';

const text = 'Cửa hàng nông sản'

export default function PageIntro() {
	return (
		<div className='PI-container'>
			<div className="images">
				<img src={introCarrot} alt="Carrot" className='carrot'/>
				<img src={introCarbage} alt="Carbage" className='carbage'/>
			</div>
			<div className="texts">
				<h3>{text}</h3>
				<Link className='return' href="#">Về trang chủ</Link>
			</div>
			
		</div>
	)
}
