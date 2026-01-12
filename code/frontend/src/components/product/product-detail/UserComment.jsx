import React, { useState } from 'react'
import { renderStars } from './RenderStars'
import '@/style/product/product-detail/UserComment.css'

const userImage = '/images/product/user-icon.png'
const userName = 'Brian Nguyen'
const createDate = '12/05/2023'
const userScore = 4
const userComment = 'Sản phẩm rất tươi ngon và chất lượng. Mình rất hài lòng với dịch vụ giao hàng nhanh chóng và đóng gói cẩn thận. Sẽ tiếp tục ủng hộ cửa hàng trong tương lai!'

export default function UserComment({ userImage, userName, createDate, userScore, userComment, ...props }) {
	const [isZoomOpen, setIsZoomOpen] = useState(false);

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
							className="w-24 h-24 rounded-lg object-cover border border-gray-200 shadow-sm cursor-pointer hover:opacity-90 transition-opacity"
							onClick={() => setIsZoomOpen(true)}
						/>

						{isZoomOpen && (
							<div
								className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4"
								onClick={() => setIsZoomOpen(false)}
							>
								<div
									className="relative max-w-4xl max-h-screen"
									onClick={(e) => e.stopPropagation()}
								>
									<button
										onClick={() => setIsZoomOpen(false)}
										className="absolute -top-10 -right-2 text-white hover:text-gray-300 transition-colors"
									>
										<i className="bi bi-x-lg text-2xl"></i>
									</button>
									<img
										src={props.image}
										alt="Review Full"
										className="max-w-full max-h-[90vh] object-contain rounded-md shadow-2xl"
									/>
								</div>
							</div>
						)}
					</div>
				)}
			</div>
		</div>
	)
}

