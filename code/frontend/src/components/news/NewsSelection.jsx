"use client";
import { useState, useEffect } from 'react';
import NewsFrame from "@/components/NewsFrame";
import '../../style/news/NewsSelection.css';
import Devider from '@/components/Devider'
import PageNumber from '@/components/PageNumber'
import PageIntro from '@/components/PageIntro'
import formatDateTime from '@/lib/formatDateTime';
import Loading from '@/components/Loading';

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000/api";

export default function NewsSelection() {
  const [news, setNews] = useState([]);
  const [currentNewsPage, setCurrentNewsPage] = useState(1);
  const [searchInput, setSearchInput] = useState(""); 
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    async function fetchNews() {
      try {
        const res = await fetch(`${BASE_URL}/news`);
        if (!res.ok) {
          throw new Error(`HTTP error ${res.status}`);
        }
        const json = await res.json();
        if(json.success) setNews(json.data);
        else throw new Error(json.message || "Fetch news failed");
      }
      catch (error) {
        console.error("Error fetching news:", error);
      }
    }
    fetchNews();
  }, [])

  if(!news) {
    return (
      <Loading />
    )
  }

  const handleNewsPageChange = (page) => {
    setCurrentNewsPage(page);
  }
  
  // Search
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const newsResults = normalizedSearch
    ? news.filter((item) =>{
      const title = item.newstitle?.toLowerCase() || "";
      const author = item.newauthor?.toLowerCase() || "";
      return title.includes(normalizedSearch) || author.includes(normalizedSearch);
    }) : news;

  // Điều chỉnh 1 page có trang 6 card news
  const pageSize = 6;
  const totalPage = Math.ceil(newsResults.length / pageSize) || 1;

  const startIndex = (currentNewsPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentNews = newsResults.slice(startIndex, endIndex);

  return (
    <div className="news-container">
      <PageIntro text="Bản tin nông sản" />

      <div className="news-information">
        <div className="news-controls">
          <div className="search-box">
            <input 
              type="text" 
              placeholder="Tìm kiếm tin tức ..." 
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
              }}
            />
            <button 
              className="search-btn"
              onClick={() => {
                setSearchTerm(searchInput);
                setCurrentNewsPage(1);
              }}>
              <i className="bi bi-search"></i>
            </button>
          </div>
        </div>

        <div className="news-selection">
          {currentNews.length > 0 ? (
            currentNews.map((news) => (
              <NewsFrame
                key={news.newsid}
                newsID={news.newsid}
                newsImage={news.newsimage}
                newsTitle={news.newstitle}
                newsAuthor={news.newsauthor}
                postedDate={formatDateTime(news.createdat)} 
              />
            ))
          ) : (
            <p id='strong'>Không tìm thấy tin tức phù hợp.</p>
          )}
        </div>

        <PageNumber currentPage={currentNewsPage} totalPages={totalPage} onPageChange={handleNewsPageChange} />
        <Devider />
      </div>

    </div>
  );
}