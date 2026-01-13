"use client";

import { useAccount } from '@/context/AccountContext';
import Loading from '@/components/Loading';
import { useState, useEffect } from 'react';
import { fetchFavorite } from '@/services/user';
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardFooter,
	CardTitle,
} from "@/components/ui/card"
import { PaginationSection } from "@/components/PaginationSection"
import formatMoney from "@/lib/formatPrice";
import ProductDisplay from '@/components/ProductDisplay';

const Favorite = () => {
	const { user, loading } = useAccount();
	const [page, setPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const [data, setData] = useState([]);
	const [favoriteLoading, setFavoriteLoading] = useState(false);

	const limit = 9;

	const fetchFavoriteData = async () => {
		try {
			setFavoriteLoading(true);
			const res = await fetchFavorite(page, limit);
			setData(res.data);
			setTotalPages(res.pagination.totalPages);
		} catch (error) {
			console.log(error);
		} finally {
			setFavoriteLoading(false);
		}
	};

	useEffect(() => {
		if (page < 1 || page > totalPages) return;
		fetchFavoriteData();
	}, [page]);

	// Debug logging
	console.log("Favorite Page State:", { loading, user, favoriteLoading });


	if (loading || !user || favoriteLoading) {
		return (
			<div className="flex items-center justify-center h-full w-full">
				<Loading />
			</div>
		);
	}

	if (data.length <= 0) {
		return (
			<div className="flex items-center justify-center h-full w-full mt-5">
				<div className="text-[var(--green)]">
					Chưa có sản phẩm yêu thích nào.
				</div>
			</div>
		);
	}

	return (
		<section className="w-full">
			<div className="flex-1 p-10 bg-white">
				<h2 className="text-[var(--green)] font-bold text-xl mb-6 flex items-center gap-3">
					<i className="bi bi-heart text-2xl"></i>
					Danh sách yêu thích
				</h2>
				{data.length <= 0 ? (
					<div className="text-gray-500">
						Chưa có sản phẩm yêu thích nào.
					</div>
				) : (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{data.map((item) => (
							<ProductDisplay
								className="w-full h-full"
								key={item.productid}
								type="favorite-food"
								productId={item.productid}
								productName={item.productname}
								productImage={item.productimage}
								newPrice={item.newprice}
								price={item.priceperunit}
								unit={item.unit}
								unitAmount={1}
								storage={item.storage}
								ratingScore={Number(item.rate).toFixed(1)}
								ratingCount={item.rate_count}
								buyingCount={item.purchases}
								customerCount={item.customer_count} />
						))}
					</div>
				)}
			</div>
			<PaginationSection page={page} totalPages={totalPages} setPage={setPage} />
		</section>
	);
};

export default Favorite;
