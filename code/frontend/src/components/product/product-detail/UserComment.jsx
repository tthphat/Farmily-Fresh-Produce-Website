import React, { useState } from 'react'
import { renderStars } from './RenderStars'
import '@/style/product/product-detail/UserComment.css'

const userImage = '/images/product/user-icon.png'
const userName = 'Brian Nguyen'
const createDate = '12/05/2023'
const userScore = 4
const userComment = 'Sản phẩm rất tươi ngon và chất lượng. Mình rất hài lòng với dịch vụ giao hàng nhanh chóng và đóng gói cẩn thận. Sẽ tiếp tục ủng hộ cửa hàng trong tương lai!'

export default function UserComment({ userImage, userName, createDate, userScore, userComment, isAdmin, isHidden, onToggleState, ratingId, ...props }) {
	const [isZoomOpen, setIsZoomOpen] = useState(false);

	return (
		<div className={`UC-container relative ${isHidden ? 'opacity-60 bg-gray-100' : ''}`}>
			{/* Admin Badge */}
			{isAdmin && isHidden && (
				<div className="absolute top-2 right-2 bg-red-100 text-red-600 px-2 py-1 rounded text-xs font-bold border border-red-200">
					<i className="bi bi-eye-slash-fill mr-1"></i> Bị ẩn
				</div>
			)}

			{/* Admin Toggle Button */}
			{isAdmin && (
				<button
					onClick={() => onToggleState(ratingId)}
					className={`absolute bottom-2 right-2 px-3 py-1 rounded text-xs font-bold border transition-colors 
                        ${isHidden
							? 'bg-green-100 text-green-700 border-green-300 hover:bg-green-200'
							: 'bg-gray-100 text-gray-600 border-gray-300 hover:bg-gray-200'
						}`}
				>
					{isHidden ? (
						<>
							<i className="bi bi-eye-fill mr-1"></i> Hiện đánh giá
						</>
					) : (
						<>
							<i className="bi bi-eye-slash mr-1"></i> Ẩn đánh giá
						</>
					)}
				</button>
			)}
			<img src={userImage} alt="user" className="user-avatar" />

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
								className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4" // Tăng độ tối nền lên /90 cho tập trung
								onClick={() => setIsZoomOpen(false)}
							>
								{/* Container tương đối để chứa ảnh */}
								<div
									className="relative flex items-center justify-center w-full h-full"
									onClick={(e) => e.stopPropagation()} // Chặn click vào vùng ảnh
								>
									{/* Nút đóng: Đổi sang fixed góc màn hình để không bị trôi mất khi ảnh quá to */}
									<button
										onClick={() => setIsZoomOpen(false)}
										className="fixed top-5 right-5 z-50 text-white/70 hover:text-white bg-black/50 hover:bg-black/80 rounded-full p-2 transition-all"
									>
										<i className="bi bi-x-lg text-3xl"></i>
									</button>

									{/* Ảnh: Cho phép to tối đa 95% màn hình */}
									<img
										src={props.image}
										alt="Review Full"
										className="max-w-[95vw] max-h-[95vh] object-contain rounded-lg shadow-2xl"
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

