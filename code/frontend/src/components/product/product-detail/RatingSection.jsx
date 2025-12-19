'use client'
import React, { useState } from 'react'
import UserComment from './UserComment'
import PageNumber from '@/components/PageNumber'
import '@/style/product/product-detail/RatingSection.css'

export const userComments = [
	{
		userId: 1,
		userImage: '/images/product/user-icon.png',
		userName: 'Brian Nguyen',
		createAt: '12/05/2023',
		score: 4,
		userComment:
			'Sản phẩm rất tươi ngon và chất lượng. Mình rất hài lòng với dịch vụ giao hàng nhanh chóng và đóng gói cẩn thận. Sẽ tiếp tục ủng hộ cửa hàng trong tương lai!',
	},
	{
		userId: 2,
		userImage: '/images/product/user-icon.png',
		userName: 'Ngọc Anh',
		createAt: '20/06/2023',
		score: 5,
		userComment:
			'Hoa quả giao tới còn rất tươi, đóng gói chắc chắn. Mình đặt thử lần đầu nhưng ấn tượng tốt, sẽ giới thiệu cho bạn bè cùng dùng.',
	},
	{
		userId: 3,
		userImage: '/images/product/user-icon.png',
		userName: 'Minh Hoàng',
		createAt: '02/07/2023',
		score: 3,
		userComment:
			'Chất lượng sản phẩm ổn với mức giá hiện tại. Thời gian giao hàng hơi lâu hơn dự kiến một chút nhưng nhìn chung vẫn hài lòng.',
	},
	{
		userId: 4,
		userImage: '/images/product/user-icon.png',
		userName: 'Thu Hà',
		createAt: '15/07/2023',
		score: 5,
		userComment:
			'Mình đặt trái cây để biếu gia đình, ai cũng khen tươi và ngọt. Nhân viên tư vấn nhiệt tình, sẽ quay lại đặt vào dịp lễ.',
	},
	{
		userId: 5,
		userImage: '/images/product/user-icon.png',
		userName: 'Quốc Bảo',
		createAt: '28/07/2023',
		score: 4,
		userComment:
			'Rau củ sạch, còn tươi và không bị dập. Giá hơi cao hơn chợ một chút nhưng đổi lại yên tâm về chất lượng.',
	},
]

export default function RatingSection() {
	const [currentCommentPage, setCurrentCommentPage] = useState(1);
	const handleCommentPageChange = (page) => {
		setCurrentCommentPage(page);
	}

	return (
		<div>
			<div className="RS-container">
				
				<div className="user-comments">
					{userComments.map((item) => (
						<UserComment 
							key={item.userId}
							userImage={item.userImage}
							userName={item.userName}
							createDate={item.createAt}
							userScore={item.score}
							userComment={item.userComment}
						/>
					))}
				</div>

				<PageNumber 
					currentPage={currentCommentPage}
					totalPages={Math.ceil(userComments.length / 5)}
					onPageChange={handleCommentPageChange}
				/>
			</div>
		</div>
	)
}
