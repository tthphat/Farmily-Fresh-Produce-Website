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
import { useSearchParams } from 'next/navigation'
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
			key = {product.productid}
			productId={product.productid}
			productName={product.productname}
			productImage={product.productimage || '/images/RedApple.jpg'}
			price={product.priceperunit || 0}
			newPrice={0}
			unit={product.unit || 'kg'}
			unitAmount={product.unitamount || 1}
			ratingScore={Math.floor(product.rate * 10) / 10}
			ratingCount={product.rate_count}
			buyingCount={product.purchases}
			customerCount={1}
		/>
	));
}

export default function Product() {
	const searchParams = useSearchParams();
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
	const [searchInput, setSearchInput] = useState(""); // giá trị người dùng nhập
	const [activeKeyword, setActiveKeyword] = useState(""); // từ khóa thực sự dùng để fetch
	const [sortOption, setSortOption] = useState("none"); // cách sắp xếp hiện tại

	// Đọc loại sản phẩm từ query ?ptype để đồng bộ với dropdown ở Header
	useEffect(() => {
		const ptypeParam = searchParams.get('ptype');
		if (ptypeParam === null) {
			setSelectedType(null);
		} else {
			const parsed = Number(ptypeParam);
			setSelectedType(Number.isNaN(parsed) ? null : parsed);
		}
		setCurrentProductPage(1);
	}, [searchParams]);

	// Tự động điều chỉnh current page nếu dữ liệu thay đổi
	useEffect(() => {
		const totalPages = Math.max(1, Math.ceil((products?.length || 0) / PRODUCTS_PER_PAGE) || 1);
		if (currentProductPage > totalPages) {
			setCurrentProductPage(totalPages);
		}
	}, [products, currentProductPage]);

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
					keyword: activeKeyword || undefined,
				});
				if (isMounted) setProducts(data || []);
			} catch (err) {
				console.error('Load products failed', err);
				if (isMounted) setError(err.message || 'Không thể tải sản phẩm');
			} finally {
				if (isMounted) setLoading(false);
			}
		}

		load();
		return () => {
			isMounted = false;
		};
	}, [selectedType, activeKeyword]);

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
		if(openMenu === 'sort') {
			setOpenMenu('arrange');
			return;
		}
		setOpenMenu(prev => (prev === 'arrange' ? null : 'arrange'));
	};

	const handleToggleSort = () => {
		if(openMenu === 'arrange') {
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

	const handleSelectSort = (option) => {
		setSortOption(option);
		setCurrentProductPage(1);
		setOpenMenu(null);
	};

	const handleSearch = () => {
		// Chỉ khi bấm nút search mới áp dụng từ khóa
		const keyword = searchInput.trim();
		setActiveKeyword(keyword);
		setCurrentProductPage(1);
		setCurrentComboPage(1);
	};

	// Tính toán phân trang cho sản phẩm
	const totalProductPages = Math.max(1, Math.ceil((products?.length || 0) / PRODUCTS_PER_PAGE) || 1);
	const sortedProducts = React.useMemo(() => {
		const arr = [...(products || [])];
		const toNum = (v) => (typeof v === 'number' ? v : v ? Number(v) : 0);

		switch (sortOption) {
			case 'newest':
				// ưu tiên createdate, fallback productid
				return arr.sort((a, b) => {
					const aTime = a.createdate ? new Date(a.createdate).getTime() : 0;
					const bTime = b.createdate ? new Date(b.createdate).getTime() : 0;
					if (aTime !== bTime) return bTime - aTime;
					return toNum(b.productid) - toNum(a.productid);
				});
			case 'price_desc':
				return arr.sort((a, b) => toNum(b.priceperunit) - toNum(a.priceperunit));
			case 'price_asc':
				return arr.sort((a, b) => toNum(a.priceperunit) - toNum(b.priceperunit));
			case 'rating_desc':
				return arr.sort((a, b) => toNum(b.rate) - toNum(a.rate));
			case 'rating_asc':
				return arr.sort((a, b) => toNum(a.rate) - toNum(b.rate));
			case 'popular':
				// nếu có trường purchases thì sort theo, nếu không giữ nguyên
				return arr.sort((a, b) => toNum(b.purchases) - toNum(a.purchases));
			default:
				return arr;
		}
	}, [products, sortOption]);

	const pagedProducts = !loading && !error
		? sortedProducts.slice(
			(currentProductPage - 1) * PRODUCTS_PER_PAGE,
			currentProductPage * PRODUCTS_PER_PAGE
		)
		: [];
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
			<PageIntro text='Cửa hàng sản phẩm'/>
			<div className='P-container'>
				<section className="P-product">
					<SectionTextDecor text='Các mặt hàng'/>
					
					<div className="P-filters">
						<div className="searching">
							<input
								type="text"
								className="search-bar"
								name="search-input"
								placeholder="Tìm kiếm..."
								aria-label="Search Bar"
								value={searchInput}
								onChange={(e) => setSearchInput(e.target.value)}
							/>
							<button className="search-icon" type="button" onClick={handleSearch}>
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
									<button
										type="button"
										className={`item ${sortOption === 'popular' ? 'item-active' : ''}`}
										onClick={() => handleSelectSort('popular')}
									>
										Phổ biến
									</button>
									<button
										type="button"
										className={`item ${sortOption === 'newest' ? 'item-active' : ''}`}
										onClick={() => handleSelectSort('newest')}
									>
										Mới nhất
									</button>
									<button
										type="button"
										className={`item ${sortOption === 'price_desc' ? 'item-active' : ''}`}
										onClick={() => handleSelectSort('price_desc')}
									>
										Giá giảm dần
									</button>
									<button
										type="button"
										className={`item ${sortOption === 'price_asc' ? 'item-active' : ''}`}
										onClick={() => handleSelectSort('price_asc')}
									>
										Giá tăng dần
									</button>
									<button
										type="button"
										className={`item ${sortOption === 'rating_desc' ? 'item-active' : ''}`}
										onClick={() => handleSelectSort('rating_desc')}
									>
										Đánh giá giảm dần
									</button>
									<button
										type="button"
										className={`item ${sortOption === 'rating_asc' ? 'item-active' : ''}`}
										onClick={() => handleSelectSort('rating_asc')}
									>
										Đánh giá tăng dần
									</button>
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
							{repeatProductDisplays(pagedProducts)}
						</div>
					)}

					<PageNumber 
						currentPage={currentProductPage} 
						totalPages={totalProductPages} 
						onPageChange={handleProductChange} 
					/>
				</section>
				
				<section className="P-combo">
					<SectionTextDecor text='Combo mặt hàng'/>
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
							{!loadingCombos && !comboError && 
								pagedCombos.map((combo) => (
									<ProductDisplay
										type='combo'
										key={combo.productid}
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
								))
							}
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