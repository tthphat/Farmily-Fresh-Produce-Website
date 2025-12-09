import Image from 'next/image';
import '../../../style/news/new-detail/NewsDetail.css';

export default function NewsDetail({ title, imgUrl, author, date, content }) {
    return (
        <div className="news-detail-wrapper">
            <div className="news-detail-container">
                <h1 className="news-title">{title}</h1>
                <div className="news-header">
                    <div className="news-image">
                        <Image src={imgUrl} alt={title} width={800} height={500} style={{ objectFit: "contain", maxWidth: "100%", height: "auto" }} />
                    </div>
                    <div className="news-meta">
                        <p>By: {author}</p>
                        <p>Posted on: {date}</p>
                    </div>
                </div>
                <div className="news-content">
                    {Array.isArray(content) ? content.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                    )) : content}
                </div>
            </div>
            <div className="news-actions">
                <button className="back-btn">Quay về</button>
            </div>
        </div>
    );
}