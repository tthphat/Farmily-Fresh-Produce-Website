import React from 'react';
import Image from 'next/image';
import '../../style/news/NewsCard.css';

export default function NewsCard({ imgUrl, title, author, date }) {
    return (
        <div className="news-card">
            <div className="news-card-image">
                <Image src={imgUrl} alt={title} fill style={{ objectFit: 'cover' }} />
            </div>
            <div className="news-card-content">
                <h3 className="news-card-title">{title}</h3>
                <div className="news-card-meta">
                    <p className="news-author"><span>By:</span> {author}</p>
                    <p className="news-date"><span>Posted on:</span> {date}</p>
                </div>
            </div>
        </div>
    );
}