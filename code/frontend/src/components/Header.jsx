"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import "@/style/Header.css";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function Header() {
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const isActive = (path) => pathname === path;

	const { user } = useAuth();
	const { cartItems } = useCart();
	const [isOpen, setIsOpen] = useState(false);
	const [selectedOption, setSelectedOption] = useState('Menu sản phẩm');
	const [keyword, setKeyword] = useState('');

	useEffect(() => {
		const k = searchParams.get('keyword');
		setKeyword(k || '');
	}, [searchParams]);

	const handleSearch = () => {
		if (keyword.trim()) {
			router.push(`/product?keyword=${encodeURIComponent(keyword.trim())}`);
		} else {
			router.push('/product');
		}
	};

	const handleClear = () => {
		setKeyword('');
		router.push('/product');
	};

	const options = ["Trái cây", "Rau củ", "Thịt / Trứng", "Đồ uống", "Chế biến"]; // TODO: gọi api load catagories, Link đến các page catagories

	// Map text option -> ptypeid để đồng bộ với PRODUCT_TYPE_FILTERS ở trang sản phẩm
	const CATEGORY_TO_PTYPE = {
		"Trái cây": 1,
		"Rau củ": 2,
		"Thịt / Trứng": 3,
		"Đồ uống": 4,
		"Chế biến": 5,
	};

	const router = useRouter();

	const dropdownRef = useRef(null);

	// Close dropdown when clicking outside
	useEffect(() => {
		function handleClickOutside(e) {
			if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
				setIsOpen(false);
			}
		}
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const handleSelectCategory = (opt) => {
		setIsOpen(false);
		setSelectedOption(opt);

		const ptypeId = CATEGORY_TO_PTYPE[opt] ?? null;
		if (ptypeId) {
			router.push(`/product?ptype=${ptypeId}`);
		} else {
			router.push("/product");
		}
	};

	return (
		<header className="header">
			<div className="header-top">
				<div className="container">
					<div className="inner-wrap">
						<div className="heading">
							<Link href="/" className="logo">
								<img src="/images/logo.png" alt="logo-brand" />
							</Link>
							<div className="search-bar">
								<div className="relative flex">
									<input
										type="text"
										id="search-input"
										name="search-input"
										placeholder="Tìm kiếm..."
										aria-label="Search Bar"
										value={keyword}
										onChange={(e) => setKeyword(e.target.value)}
										onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
									/>
									{keyword && (
										<button
											type="button"
											className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-red-500"
											onClick={handleClear}
											aria-label="Clear Search"
										>
											<i className="bi bi-x-circle-fill"></i>
										</button>
									)}
								</div>
								<button
									type="button"
									id="search-btn"
									aria-label="Search Button"
									onClick={handleSearch}
								>
									Search<i className="bi bi-search"></i>
								</button>
							</div>

							<div className="user-utilities">
								<Link href={user ? "/account" : "/login"}>
									<i className={user ? "bi bi-person-circle text-[var(--green)]" : "bi bi-person-circle"}></i>
								</Link>

								<Link href={user ? "/cart" : "/login"} className="relative">
									<i className="bi bi-cart3"></i>
									{user && cartItems.length > 0 && (
										<span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
											{cartItems.reduce((acc, item) => acc + item.quantity, 0)}
										</span>
									)}
								</Link>

								<Link href={user ? "/account/favorite" : "/login"}>
									<i className="bi bi-heart"></i>
								</Link>

							</div>
						</div>
					</div>
				</div>
			</div>
			<div className="header-bottom">
				<div className="container">
					<div className="navbar">
						<div className="drop-down" ref={dropdownRef}>
							<button type="button" id='drop-btn' onClick={() => setIsOpen(!isOpen)}>
								<i className="bi bi-list"></i>
								{selectedOption}
							</button>
							{isOpen && (
								<div className="menu">
									<div className="menu-item">
										{options.map((opt) => (
											<button type="button"
												key={opt}
												onClick={() => handleSelectCategory(opt)}
											>
												{opt}
											</button>
										))}
									</div>
								</div>
							)}
						</div>
						<nav className="navigation">
							<ul className="list">
								<li className="nav-item">
									<Link
										href="/"
										className={`nav-link ${isActive("/") ? "activeHeader" : ""}`}
									>
										Trang chủ
									</Link>
								</li>

								<li className="nav-item">
									<Link
										href="/product"
										className={`nav-link ${isActive("/product") ? "activeHeader" : ""}`}
									>
										Sản phẩm
									</Link>
								</li>

								<li className="nav-item">
									<Link
										href="/news"
										className={`nav-link ${isActive("/news") ? "activeHeader" : ""}`}
									>
										Tin tức
									</Link>
								</li>

								<li className="nav-item">
									<Link
										href="/contact"
										className={`nav-link ${isActive("/info") ? "activeHeader" : ""}`}
									>
										Thông tin
									</Link>
								</li>
							</ul>
						</nav>
					</div>
				</div>
			</div>
		</header>
	);
}