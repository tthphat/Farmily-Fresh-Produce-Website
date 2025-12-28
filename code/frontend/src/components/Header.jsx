"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import "@/style/Header.css";
import { usePathname } from "next/navigation";

export default function Header() {
    const pathname = usePathname();
    const isActive = (path) => pathname === path;

    const { user } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState('Menu sản phẩm');
    const options = ["Trái cây", "Rau củ", "Chế biến", "Thịt/Cá", "Nước uống"]; // TODO: gọi api load catagories, Link đến các page catagories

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
                                <input type="text" id="search-input" name="search-input" placeholder="Tìm kiếm..." aria-label="Search Bar" />
                                <button type="button" id="search-btn" aria-label="Search Button">Search<i className="bi bi-search"></i></button>
                            </div>
                            <div className="user-utilities">
                                <Link href={user ? "/account" : "/login"}>
                                    <i className={user ? "bi bi-person-circle text-[var(--green)]" : "bi bi-person-circle"}></i>
                                </Link>

                                <Link href={user ? "/cart" : "/login"}>
                                    <i className="bi bi-cart3"></i>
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
                                                onClick={() => {
                                                    setIsOpen(false);
                                                    setSelectedOption(opt);
                                                }}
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