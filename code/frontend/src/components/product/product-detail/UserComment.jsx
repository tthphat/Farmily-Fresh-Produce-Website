import React from 'react'
import { renderStars } from './RenderStars'
import '@/style/product/product-detail/UserComment.css'

const userImage = '/images/product/user-icon.png'
const userName = 'Brian Nguyen'
const createDate = '12/05/2023'
const userScore = 4
const userComment = 'Sản phẩm rất tươi ngon và chất lượng. Mình rất hài lòng với dịch vụ giao hàng nhanh chóng và đóng gói cẩn thận. Sẽ tiếp tục ủng hộ cửa hàng trong tương lai!'

export default function UserComment({ userImage, userName, createDate, userScore, userComment, ...props }) {
	return (
		<div className='UC-container'>
			<img src={userImage} alt="user" />

			<div className="user-info">
				<div className="information">
					<span id="strong" className='mr-[10px]'>{userName}</span>
					<span className="create">({createDate})</span>

					<div className="user-score">
						<span>Đánh giá:</span>
						<div className='stars-container'>
							{renderStars(userScore)}
						</div>
						<span>({userScore}/5)</span>
					</div>
				</div>

				<p className="user-comment">
					{userComment}
				</p>
				{props.image && (
					<div className="mt-2">
						<img
							src={props.image}
							alt="Review"
							className="w-24 h-24 rounded-lg object-cover border border-gray-200 shadow-sm"
							onClick={() => window.open(props.image, '_blank')}
							style={{ cursor: 'pointer' }}
						/>
					</div>
				)}
			</div>
		</div>
	)
}
