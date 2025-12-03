"use client";
import { useState } from 'react';
import '@/style/header.css'

export default function Header(){
    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState('Menu sản phẩm');
    const options = ["Trái cây", "Rau củ", "Chế biến", "Thịt/Cá", "Nước uống"];

    return(
        <header className="header">
            <div className="header-top">
                <div className="container">
                    <div className="inner-wrap">
                        <div className="heading">
                            <div className="logo">
                                <img src="/images/logo.png" alt="logo-brand" />
                            </div>
                            <div className="search-bar">
                                <input type="text" id="search-input" name="search-input" placeholder="Tìm kiếm..." aria-label="Search Bar"/>
                                <button type="button" id="search-btn" aria-label="Search Button">Search<i className="bi bi-search"></i></button>
                            </div>
                            <div className="user-utilities">
                                <i className="bi bi-person-circle"></i>
                                <i className="bi bi-cart3"></i>
                                <i className="bi bi-heart"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="header-bottom">
                <div className="container">
                    <div className="navbar">
                        <div className="drop-down">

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
                                <li className="nav-item"><a href="#" className="nav-link">Trang chủ</a></li>
                                <li className="nav-item"><a href="#" className="nav-link">Sản phẩm</a></li>
                                <li className="nav-item"><a href="#" className="nav-link">Tin tức</a></li>
                                <li className="nav-item"><a href="#" className="nav-link">Thông tin</a></li>
                            </ul>
                        </nav>
                    </div>
                </div>
            </div>
        </header>
    );
}