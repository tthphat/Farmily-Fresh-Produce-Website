'use client'
import React, { useEffect, useState } from 'react'
import '@/style/product/Product.css'
import Devider from '../Devider'
import PageIntro from '../PageIntro'
import SectionTextDecor from '../SectionTextDecor'
import ProductDisplay from '../ProductDisplay'
import PageNumber from '../PageNumber'
import NewsSection from '../NewsSection'
import Link from 'next/link'
import { fetchProducts, fetchCombos } from '@/services/product'

// Tạm thời: rating/buying chưa có API riêng
const DEFAULT_RATING_SCORE = 0;
const DEFAULT_RATING_COUNT = 0;
const DEFAULT_BUYING_COUNT = 0;

// Phân trang: số item mỗi trang
// Layout hiện tại ~5 cột → 3 hàng ≈ 15 sản phẩm
const PRODUCTS_PER_PAGE = 15;
// Combo: 1 hàng (3 combo)
const COMBOS_PER_PAGE = 3;

// Map loại sản phẩm → ptypeid trong database
// Cần khớp với bảng ProductType trên Supabase
const PRODUCT_TYPE_FILTERS = [
	{ id: null, label: 'Tất cả' },
	{ id: 1, label: 'Trái cây' },
	{ id: 2, label: 'Rau củ' },
	{ id: 3, label: 'Thịt / Trứng' },
	{ id: 4, label: 'Đồ uống' },
	{ id: 5, label: 'Chế biến' },
];

export function repeatProductDisplays(products = []) {
	return products.map((product) => (
		<ProductDisplay
			type='food-frame'
			key={product.productid}
			productId={product.productid}
			productName={product.productname}
			productImage={product.productimage || '/images/RedApple.jpg'}
			price={product.priceperunit || 0}
			newPrice={0}
			unit={product.unit || 'kg'}
			unitAmount={product.unitamount || 1}
			ratingScore={DEFAULT_RATING_SCORE}
			ratingCount={DEFAULT_RATING_COUNT}
			buyingCount={DEFAULT_BUYING_COUNT}
			customerCount={1}
		/>
	));
}

export default function Product() {
	const [currentProductPage, setCurrentProductPage] = useState(1);
	const [currentComboPage, setCurrentComboPage] = useState(1);
	const [openMenu, setOpenMenu] = useState(null);
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [combos, setCombos] = useState([]);
	const [loadingCombos, setLoadingCombos] = useState(true);
	const [comboError, setComboError] = useState(null);
	const [selectedType, setSelectedType] = useState(null); // ptypeid hiện tại
	const [searchTerm, setSearchTerm] = useState('');
	const [totalProductPages, setTotalProductPages] = useState(1);

	// Tự động điều chỉnh current page nếu dữ liệu thay đổi cho combo (vì combo vẫn dùng client-side slice hoặc ít dữ liệu)
	// useEffect(() => {
	// 	const totalPages = Math.max(1, Math.ceil((products?.length || 0) / PRODUCTS_PER_PAGE) || 1);
	// 	if (currentProductPage > totalPages) {
	// 		setCurrentProductPage(totalPages);
	// 	}
	// }, [products, currentProductPage]);

	useEffect(() => {
		const totalPages = Math.max(1, Math.ceil((combos?.length || 0) / COMBOS_PER_PAGE) || 1);
		if (currentComboPage > totalPages) {
			setCurrentComboPage(totalPages);
		}
	}, [combos, currentComboPage]);

	useEffect(() => {
		let isMounted = true;

		async function load() {
			setLoading(true);
			setError(null);
			try {
				const data = await fetchProducts({
					ptypeId: selectedType ?? undefined,
					keyword: searchTerm || undefined,
					page: currentProductPage,
					limit: PRODUCTS_PER_PAGE
				});
				if (isMounted) {
					// Backend returns { products, total, page, limit }
					const list = Array.isArray(data) ? data : (data.products || []);
					const total = data.total || list.length;
					setProducts(list);
					setTotalProductPages(Math.ceil(total / PRODUCTS_PER_PAGE) || 1);
				}
			} catch (err) {
				console.error('Load products failed', err);
				if (isMounted) setError(err.message || 'Không thể tải sản phẩm');
			} finally {
				if (isMounted) setLoading(false);
			}
		}

		// Debounce search
		const timer = setTimeout(() => {
			load();
		}, searchTerm ? 500 : 0);

		return () => {
			isMounted = false;
			clearTimeout(timer);
		};
	}, [selectedType, searchTerm, currentProductPage]);

	// Load combo từ backend (dựa trên bảng ProductCombo)
	useEffect(() => {
		let isMounted = true;

		async function loadCombos() {
			setLoadingCombos(true);
			setComboError(null);
			try {
				const data = await fetchCombos();
				if (isMounted) setCombos(data || []);
			} catch (err) {
				console.error('Load combos failed', err);
				if (isMounted) setComboError(err.message || 'Không thể tải combo');
			} finally {
				if (isMounted) setLoadingCombos(false);
			}
		}

		loadCombos();
		return () => {
			isMounted = false;
		};
	}, []);

	const handleProductChange = (page) => {
		setCurrentProductPage(page);
	};

	const handleComboChange = (page) => {
		setCurrentComboPage(page);
	};

	const handleToggleArrange = () => {
		if (openMenu === 'sort') {
			setOpenMenu('arrange');
			return;
		}
		setOpenMenu(prev => (prev === 'arrange' ? null : 'arrange'));
	};

	const handleToggleSort = () => {
		if (openMenu === 'arrange') {
			setOpenMenu('sort');
			return;
		}
		setOpenMenu(prev => (prev === 'sort' ? null : 'sort'));
	};

	const handleSelectType = (ptypeId) => {
		setSelectedType(ptypeId);
		setCurrentProductPage(1);
		setOpenMenu(null);
	};

	// Tính toán phân trang cho sản phẩm (Hiện tại đã server-side nên products chính là trang hiện tại)
	const isLastProductPage = currentProductPage === totalProductPages;

	// Tính toán phân trang cho combo
	const totalComboPages = Math.max(1, Math.ceil((combos?.length || 0) / COMBOS_PER_PAGE) || 1);
	const pagedCombos = !loadingCombos && !comboError
		? combos.slice(
			(currentComboPage - 1) * COMBOS_PER_PAGE,
			currentComboPage * COMBOS_PER_PAGE
		)
		: [];
	const isLastComboPage = currentComboPage === totalComboPages;



	return (
		<div className='P-page'>
			<PageIntro text='Cửa hàng sản phẩm' />
			<div className='P-container'>
				<section className="P-product">
					<SectionTextDecor text='Các mặt hàng' />

					<div className="P-filters">
						<div className="searching">
							<input
								type="text"
								className="search-bar"
								name="search-input"
								placeholder="Tìm kiếm..."
								aria-label="Search Bar"
								value={searchTerm}
								onChange={(e) => {
									setSearchTerm(e.target.value);
									setCurrentProductPage(1);
								}}
							/>
							<button className="search-icon">
								<i className="bi bi-search"></i>
							</button>
						</div>

						<div className="sorting">
							<button
								className="arrange"
								type="button"
								onClick={handleToggleArrange}
							>
								Phân loại <i className="bi bi-circle-square"></i>
							</button>
							{openMenu === 'arrange' && (
								<div className="arrange-dropdown">
									{PRODUCT_TYPE_FILTERS.map((type) => (
										<div key={type.label}>
											<button
												type="button"
												className={`item ${selectedType === type.id ? 'item-active' : ''}`}
												onClick={() => handleSelectType(type.id)}
											>
												{type.label}
											</button>
										</div>
									))}
								</div>
							)}

							<p
								className="sort"
								type="button"
								onClick={handleToggleSort}
							>Sắp xếp <i className="bi bi-sort-down"></i></p>
							{openMenu === 'sort' && (
								<div className="sort-dropdown">
									<button type="button" className="item">Phổ biến</button>
									<button type="button" className="item">Mới nhất</button>
									<button type="button" className="item">Giá giảm dần</button>
									<button type="button" className="item">Giá tăng dần</button>
									<button type="button" className="item">Đánh giá giảm dần</button>
									<button type="button" className="item">Đánh giá tăng dần</button>
								</div>
							)}
						</div>
					</div>

					{loading && (
						<p className="text-center mt-4">Đang tải sản phẩm...</p>
					)}
					{error && !loading && (
						<p className="text-center mt-4 text-red-500">{error}</p>
					)}
					{!loading && !error && (
						<div className={`P-products-list ${isLastProductPage ? 'P-products-list--compact' : ''}`}>
							{repeatProductDisplays(products)}
						</div>
					)}

					<PageNumber
						currentPage={currentProductPage}
						totalPages={totalProductPages}
						onPageChange={handleProductChange}
					/>
				</section>

				<section className="P-combo">
					<SectionTextDecor text='Combo mặt hàng' />

					<div className={`P-combo-info ${isLastComboPage ? 'P-combo-info--compact' : ''}`}>
						{loadingCombos && (
							<p className="text-center w-full">Đang tải combo...</p>
						)}
						{comboError && !loadingCombos && (
							<p className="text-center w-full text-red-500">{comboError}</p>
						)}
						{!loadingCombos && !comboError && combos.length === 0 && (
							<p className="text-center w-full">Hiện chưa có combo nào.</p>
						)}
						{!loadingCombos && !comboError && pagedCombos.map((combo, index) => (
							<Link
								key={`combo-${combo.productid}-${index}`}
								href={`/product/product-detail?id=${combo.product?.productid || combo.productid}`}
								className="block"
							>
								<ProductDisplay
									type='combo'
									productName={combo.product?.productname}
									productImage={combo.product?.productimage || '/images/RedApple.jpg'}
									price={combo.product?.priceperunit || 0}
									newPrice={0}
									unit={combo.product?.unit || 'kg'}
									unitAmount={combo.product?.unitamount || 1}
									ratingScore={DEFAULT_RATING_SCORE}
									ratingCount={DEFAULT_RATING_COUNT}
									buyingCount={DEFAULT_BUYING_COUNT}
									customerCount={1}
								/>
							</Link>
						))}
					</div>
					<PageNumber
						currentPage={currentComboPage}
						totalPages={totalComboPages}
						onPageChange={handleComboChange}
					/>
				</section>

				<Devider />

				<NewsSection />
			</div>
		</div>

	)
}