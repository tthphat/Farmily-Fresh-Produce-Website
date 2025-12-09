"use client";
import { useState } from 'react';
import NewsCard from "./NewsCard";
import '../../style/news/NewsSelection.css';

export default function NewsSelection() {
    const [showSortMenu, setShowSortMenu] = useState(false);

    const news = [
        {
            imgUrl: "/DemoImage/DemoNewsLandingImg.png",
            title: "Building Killer Robots Game Sehavior iOS With Fuzzy",
            author: "monalisa",
            date: "02/10/2025"
        },
        {
            imgUrl: "/DemoImage/DemoNewsLandingImg.png",
            title: "Building Killer Robots Game Sehavior iOS With Fuzzy",
            author: "monalisa",
            date: "02/10/2025"
        },
        {
            imgUrl: "/DemoImage/DemoNewsLandingImg.png",
            title: "Building Killer Robots Game Sehavior iOS With Fuzzy",
            author: "monalisa",
            date: "02/10/2025"
        },
        {
            imgUrl: "/DemoImage/DemoNewsLandingImg.png",
            title: "Building Killer Robots Game Sehavior iOS With Fuzzy",
            author: "monalisa",
            date: "02/10/2025"
        },
        {
            imgUrl: "/DemoImage/DemoNewsLandingImg.png",
            title: "Building Killer Robots Game Sehavior iOS With Fuzzy",
            author: "monalisa",
            date: "02/10/2025"
        },
    ]

    return (
        <div className="news-container">
            <div className="news-controls">
                <div className="search-box">
                    <input type="text" placeholder="Tìm kiếm tin tức ..." />
                    <button className="search-btn">
                        <i className="bi bi-search"></i>
                    </button>
                </div>
                <div className="sort-box" onClick={() => setShowSortMenu(!showSortMenu)}>
                    <span>Sắp xếp</span>
                    <i className="bi bi-layers-fill"></i>

                    {showSortMenu && (
                        <div className="sort-dropdown">
                            <div className="sort-item">Mặc định</div>
                            <div className="sort-divider"></div>
                            <div className="sort-item">Mới nhất</div>
                        </div>
                    )}
                </div>
            </div>

            <div className="news-selection">
                {news.map((news, index) => (
                    <NewsCard key={index}
                        imgUrl={news.imgUrl}
                        title={news.title}
                        author={news.author}
                        date={news.date} />
                ))}
            </div>
        </div>
    );
}