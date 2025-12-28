'use client'
import React, { useEffect, useState } from 'react'
import '@/style/product/product-detail/ProductDetail.css'
import Devider from '@/components/Devider'
import PageIntro from '@/components/PageIntro'
import SectionTextDecor from '@/components/SectionTextDecor'
import NewsSection from '@/components/NewsSection'
import QuantityStepper from '@/components/QuantityStepper'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import Loading from '@/components/Loading'
import { fetchProductById, fetchProducts, fetchProductRatings } from '@/services/product'
import { useCart } from '@/context/CartContext'
import RatingSection from './RatingSection'
import { useAiRecipe } from '@/services/useAiRecipe';
import { renderStars } from './RenderStars'
import { getRightPrice } from '@/components/ProductDisplay'
import { repeatProductDisplays } from '../Product'


// Tạm thời: buying chưa có API riêng
const DEFAULT_BUYING_COUNT = 0;

const DEFAULT_CUSTOMER_COUNT = 1;

export default function ProductDetail() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const [product, setProduct] = useState(null);
	const [otherProducts, setOtherProducts] = useState([]);
	const [loadingProduct, setLoadingProduct] = useState(true);
	const [error, setError] = useState(null);
	const [ratings, setRatings] = useState([]);
	const [averageRating, setAverageRating] = useState(0);
	const [ratingCount, setRatingCount] = useState(0);
	const [buyingQuantity, setBuyingQuantity] = useState(1);
	const { addToCart } = useCart();

	const handleAddToCart = () => {
		if (product) {
			addToCart(product, buyingQuantity);
			alert('Đã thêm sản phẩm vào giỏ hàng!');
		}
	};

	const handleBuyNow = () => {
		if (product) {
			router.push(`/checkout?productId=${product.productid}&quantity=${buyingQuantity}`);
		}
	};

	const { recipes, loading, getRecipes } = useAiRecipe();

	// Load dữ liệu sản phẩm + rating từ backend (Supabase)
	useEffect(() => {
		const id = searchParams.get('id');
		if (!id) {
			setError('Không tìm thấy mã sản phẩm');
			setLoadingProduct(false);
			return;
		}

		let isMounted = true;

		async function load() {
			setLoadingProduct(true);
			setError(null);
			try {
				const data = await fetchProductById(id);
				if (isMounted) setProduct(data);

				// Lấy thêm một số sản phẩm khác để hiển thị dưới
				const list = await fetchProducts();
				if (isMounted) {
					const others = (list || []).filter(p => p.productid !== data.productid).slice(0, 5);
					setOtherProducts(others);
				}

				// Lấy danh sách đánh giá cho sản phẩm
				const ratingResult = await fetchProductRatings(id);
				if (isMounted && ratingResult) {
					setRatings(ratingResult.ratings || []);
					setAverageRating(ratingResult.averageRating || 0);
					setRatingCount(ratingResult.ratingCount || 0);
				}
			} catch (err) {
				console.error('Load product detail failed', err);
				if (isMounted) setError(err.message || 'Không thể tải chi tiết sản phẩm');
			} finally {
				if (isMounted) setLoadingProduct(false);
			}
		}

		load();
		return () => {
			isMounted = false;
		};
	}, [searchParams]);

	if (loadingProduct) {
		return <Loading />;
	}

	if (error) {
		return (
			<div className="PDetail-page">
				<PageIntro text='Chi tiết sản phẩm' />
				<div className="PDetail-container">
					<p className="text-center text-red-500 mt-4">{error}</p>
				</div>
			</div>
		);
	}

	if (!product) {
		return null;
	}

	return (
		<div className="PDetail-page">
			<PageIntro text='Chi tiết sản phẩm' />

			<div className="PDetail-container">
				<section className="PDetail-product-info">
					<div className="product-image">
						<img src={product.productimage || '/images/RedApple.jpg'} alt="product" />
					</div>

					<div className="PDetail-text">
						<div className="product-title">
							<div className="title">
								<h5>Sản phẩm:</h5>
								<p>{product.productname}</p>
							</div>
							<div className="info">
								{getRightPrice({ price: product.priceperunit || 0, unitAmount: product.unitamount || 1, unit: product.unit || 'kg' })}
								<p>Lượt mua: {DEFAULT_BUYING_COUNT}</p>
							</div>
						</div>

						<div className="buying-info">
							<p><span id='strong' className='mr-[10px]'>Số lượng cần mua:</span> {buyingQuantity * (product.unitamount || 1)} {product.unit || 'kg'}</p>
							<QuantityStepper
								number={buyingQuantity}
								onIncrease={() => setBuyingQuantity(q => q + 1)}
								onDecrease={() => setBuyingQuantity(q => Math.max(1, q - 1))}
							/>
							<div>
								<span id='strong' className='mr-[10px]'>Tổng tiền thanh toán:</span>
								<span className='total-cost'>{(buyingQuantity * (product.priceperunit || 0)).toLocaleString('vi-VN')}đ</span>
							</div>
						</div>

						<div className="rating-info">
							<p id='strong'>Đánh giá:</p>
							<div className="stars">
								{renderStars(averageRating || 0)}
								<span className='ml-[10px]'>{(averageRating || 0).toFixed(1)}</span>
							</div>
							<p className='rating-score'>({ratingCount} lượt đánh giá)
								<Link className='comment-anchor' href='#user-rating'>Xem chi tiết</Link>
							</p>
						</div>

						<div className="buttons">
							<button id="greenButtonDecor" onClick={handleBuyNow}>Mua ngay</button>
							<button id="greenOutlineButtonDecor" onClick={handleAddToCart}><i className="bi bi-cart-plus"></i> Thêm vào giỏ hàng</button>
						</div>
					</div>

				</section>

				<div className="PDetail-description">
					<button 
						className='AI-button' 
						onClick={() => getRecipes(product.productid)}
						disabled={loading}
					>
						<i className="bi bi-stars mr-[10px]"></i>
						{loading ? 'Đang tính toán...' : 'Gợi ý món ăn từ AI'}
					</button>

					{/* Hiển thị kết quả dưới nút bấm */}
					{recipes?.length > 0 && (
						<div className="mt-4 p-4 bg-green-50 rounded-lg">
							{recipes.map((r, i) => (
								<div key={i} className="mb-2 font-semibold text-green-800">• {r.title}</div>
							))}
						</div>
					)}

					<SectionTextDecor text='Mô tả sản phẩm' />
					<div className='description'>
						<p>{product.productdescription || 'Hiện chưa có mô tả cho sản phẩm này.'}</p>
					</div>
				</div>

				<section className="other-products">
					<SectionTextDecor text='Một số sản phẩm khác' />
					<Devider />
					<div className="list">
						{repeatProductDisplays(otherProducts)}
					</div>
				</section>

				<section id='user-rating' className="user-rating">
					<SectionTextDecor text='Đánh giá' />
					<RatingSection ratings={ratings} />
				</section>

				<NewsSection />
			</div>

		</div>
	)
}
