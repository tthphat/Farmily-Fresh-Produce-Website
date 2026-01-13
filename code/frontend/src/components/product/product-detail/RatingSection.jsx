'use client'
import React, { useState } from 'react'
import UserComment from './UserComment'
import PageNumber from '@/components/PageNumber'
import '@/style/product/product-detail/RatingSection.css'

const COMMENTS_PER_PAGE = 5;

function CommentSort({ commentFilterType, commentFilter, handleSelectFilter, handleCommentFilter }) {
	return (
		<div className="comments-filter">
			<button onClick={handleCommentFilter} className="cursor-pointer font-medium comment-filter-button">
				Sắp xếp <i className="bi bi-funnel"></i>
			</button>
			<div id='comment-sort' className={!commentFilter ? "hidden" : "filter-dropdown"}>
				<p onClick={() => handleSelectFilter('latest')}
					className={commentFilterType === "latest" ? "font-bold text-[var(--green)]" : ""}
				>
					Mới nhất
				</p>

				<p onClick={() => handleSelectFilter('oldest')}
					className={commentFilterType === "oldest" ? "font-bold text-[var(--green)]" : ""}
				>
					Cũ nhất
				</p>

				<p onClick={() => handleSelectFilter('star-1')}
					className={commentFilterType === "star-1" ? "font-bold text-[var(--green)]" : ""}
				>
					1 <i className="bi bi-star"></i>
				</p>

				<p onClick={() => handleSelectFilter('star-2')}
					className={commentFilterType === "star-2" ? "font-bold text-[var(--green)]" : ""}
				>
					2 <i className="bi bi-star"></i>
				</p>

				<p onClick={() => handleSelectFilter('star-3')}
					className={commentFilterType === "star-3" ? "font-bold text-[var(--green)]" : ""}
				>
					3 <i className="bi bi-star"></i>
				</p>

				<p onClick={() => handleSelectFilter('star-4')}
					className={commentFilterType === "star-4" ? "font-bold text-[var(--green)]" : ""}
				>4 <i className="bi bi-star"></i>
				</p>

				<p onClick={() => handleSelectFilter('star-5')}
					className={commentFilterType === "star-5" ? "font-bold text-[var(--green)]" : ""}
				>
					5 <i className="bi bi-star"></i>
				</p>
			</div>
		</div>
	)
}

import { toggleReviewState } from '@/services/product'

export default function RatingSection({ ratings = [], isAdmin, onToggleRefresh }) {
	const [currentCommentPage, setCurrentCommentPage] = useState(1);
	const [commentFilter, setCommentFilter] = useState(false);
	const [commentFilterType, setCommentFilterType] = useState('latest');
	// lastest, oldest, 1, 2, 3, 4, 5


	// -------- Bộ lọc comment ------------
	const handleCommentFilter = () => {
		const filterState = document.getElementById("comment-sort")
		if (!commentFilter) {
			setCommentFilter(true);
			filterState.classList.remove("hidden");
			return;
		}
		setCommentFilter(false);
		filterState.classList.add("hidden");
	}

	const handleSelectFilter = (type) => {
		setCommentFilterType(type);
		setCommentFilter(false);
		setCurrentCommentPage(1);
	}

	const getCreatedTime = (item) => {
		const raw = item.createdate || item.created_at;
		return raw ? new Date(raw).getTime() : 0;
	};

	// Lọc + sắp xếp theo filter đã chọn
	let processedRatings = [...ratings];

	if (commentFilterType === 'latest') {
		processedRatings.sort((a, b) => getCreatedTime(b) - getCreatedTime(a));
	} else if (commentFilterType === 'oldest') {
		processedRatings.sort((a, b) => getCreatedTime(a) - getCreatedTime(b));
	} else if (commentFilterType.startsWith('star-')) {
		const star = Number(commentFilterType.split('-')[1]);
		processedRatings = processedRatings.filter((r) => Number(r.rating) === star);
	}
	// --------------------

	const handleCommentPageChange = (page) => {
		setCurrentCommentPage(page);
	};

	const handleToggleState = async (ratingId) => {
		const token = localStorage.getItem('token'); // Simplest way to get token in this context or use useAuth if passed
		// ProductDetail has useAuth, maybe pass token?
		// Let's grab from localStorage as fallback or assume standard auth storage.
		if (!token) {
			alert("Vui lòng đăng nhập lại");
			return;
		}
		try {
			await toggleReviewState(ratingId, token);
			if (onToggleRefresh) onToggleRefresh();
		} catch (error) {
			alert(error.message);
		}
	};

	if (!processedRatings || processedRatings.length === 0) {
		return (
			<div className="RS-container">
				<CommentSort
					commentFilterType={commentFilterType}
					commentFilter={commentFilter}
					handleSelectFilter={handleSelectFilter}
					handleCommentFilter={handleCommentFilter}
				/>
				<p className="text-center text-gray-500 p-[20px]">
					Không có đánh giá phù hợp.
				</p>
			</div>
		);
	}

	const totalPages = Math.max(1, Math.ceil(processedRatings.length / COMMENTS_PER_PAGE));
	const startIndex = (currentCommentPage - 1) * COMMENTS_PER_PAGE;
	const pagedRatings = processedRatings.slice(startIndex, startIndex + COMMENTS_PER_PAGE);

	return (
		<div>
			<div className="RS-container">
				<div className="user-comments">
					<CommentSort
						commentFilterType={commentFilterType}
						commentFilter={commentFilter}
						handleSelectFilter={handleSelectFilter}
						handleCommentFilter={handleCommentFilter}
					/>
					{pagedRatings.map((item) => {
						const createdRaw = item.createdate || item.created_at;
						const createdDate = createdRaw
							? new Date(createdRaw).toLocaleDateString('vi-VN')
							: '';

						return (
							<UserComment
								key={item.ratingid}
								userImage={'/images/product/user-icon.png'}
								userName={item.user?.fullname || `Người dùng #${item.userid}`}
								createDate={createdDate}
								userScore={item.rating}
								userComment={item.comment}
								image={item.image}
								ratingId={item.ratingid} // Pass Id
								isHidden={!item.state}   // state=true (visible), state=false/null (hidden) -> isHidden = !state
								isAdmin={isAdmin}
								onToggleState={handleToggleState}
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