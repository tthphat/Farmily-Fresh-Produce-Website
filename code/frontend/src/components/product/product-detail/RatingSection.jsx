'use client'
import React, { useState } from 'react'
import UserComment from './UserComment'
import PageNumber from '@/components/PageNumber'
import '@/style/product/product-detail/RatingSection.css'

const COMMENTS_PER_PAGE = 5;

export default function RatingSection({ ratings = [] }) {
	const [currentCommentPage, setCurrentCommentPage] = useState(1);

	const handleCommentPageChange = (page) => {
		setCurrentCommentPage(page);
	};

	if (!ratings || ratings.length === 0) {
		return (
			<div className="RS-container">
				<p className="text-center text-gray-500">
					Chưa có đánh giá nào cho sản phẩm này.
				</p>
			</div>
		);
	}

	const totalPages = Math.max(1, Math.ceil(ratings.length / COMMENTS_PER_PAGE));
	const startIndex = (currentCommentPage - 1) * COMMENTS_PER_PAGE;
	const pagedRatings = ratings.slice(startIndex, startIndex + COMMENTS_PER_PAGE);

	return (
		<div>
			<div className="RS-container">
				<div className="user-comments">
					{pagedRatings.map((item) => {
						const createdRaw = item.createdate || item.created_at;
						const createdDate = createdRaw
							? new Date(createdRaw).toLocaleDateString('vi-VN')
							: '';

						return (
							<UserComment
								key={item.productratingid || `${item.productid}-${item.userid}-${createdRaw || Math.random()}`}
								userImage={'/images/product/user-icon.png'}
								userName={item.user?.fullname || `Người dùng #${item.userid}`}
								createDate={createdDate}
								userScore={item.rating}
								userComment={item.comment}
							/>
						);
					})}
				</div>

				<PageNumber
						currentPage={currentCommentPage}
						totalPages={totalPages}
						onPageChange={handleCommentPageChange}
					/>
			</div>
		</div>
	)
}
