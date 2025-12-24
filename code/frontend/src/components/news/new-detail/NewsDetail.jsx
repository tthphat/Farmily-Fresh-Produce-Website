'use client';
import Image from 'next/image';
import react, { useEffect, useState } from 'react';
import '../../../style/news/new-detail/NewsDetail.css';
import Link from 'next/link';
import PageIntro from '@/components/PageIntro';
import Loading from '@/components/Loading';
import formatDateTime from '@/lib/formatDateTime';

// Demo DATA pass props

const title = "Building Killer Robots Game Sehavior iOS With Fuzzy"
const imgUrl = "/DemoImage/DemoNewsLandingImg.png"
const author = "monalisa"
const date = "02/10/2025"
const content = [
  "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim.",
  "Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus.",
  "Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper ultricies nisi.",
  "Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing sem neque sed ipsum. Nam quam nunc, blandit vel, luctus pulvinar, hendrerit id, lorem. Maecenas nec odio et ante tincidunt tempus. Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt. Duis leo. Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Sed consequat, leo eget bibendum sodales, augue velit cursus nunc,"
]

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000/api";

export default function NewsDetail({id}) {
  const [newsData, setNewsData] = useState();
  useEffect(() => {
    async function fetchNewsDetail() {
      try {
        const res = await fetch(`${BASE_URL}/news/${id}`);
        if(!res.ok) {
          throw new Error(`HTTP error ${res.status}`);
        }
        const json = await res.json();
        if(json.success) setNewsData(json.data);
        else throw new Error(json.message || "Fetch news detail failed");
      }
      catch (error) {
        console.error("Error fetching news detail:", error);
      }
    }
    fetchNewsDetail();
  }, [])

  if(!newsData) {
    return (<Loading />);
  }

  return (
    <div className="NDetail-container">
      <PageIntro text='Chi tiết bản tin' />

      <div className="news-detail-wrapper">
        <div className="news-detail-container">
          <h1 className="news-title">{newsData.newtitle}</h1>
          <div className="news-header">
            <div className="news-image">
              <img src={newsData.newsimage} alt={newsData.newtitle} width={800} height={500} style={{ objectFit: "contain", maxWidth: "100%", height: "auto" }} />
            </div>
            <div className="news-meta">
              <p>By: {newsData.newsauthor}</p>
              <p>Posted on: {formatDateTime(newsData.createdat)}</p>
              </div>
            </div>
          <div className="news-content">
            {Array.isArray(newsData.newscontent)
            ? newsData.newscontent.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))
            : <p>{newsData.newscontent}</p>}
          </div>
        </div>
        <div className="news-actions">
          <Link href="/news" id='greenButtonDecor'>Quay về</Link>
        </div>
      </div>
    </div>

  );
}