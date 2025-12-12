import Image from 'next/image';
import '../../../style/news/new-detail/NewsDetail.css';

// Demo DATA pass props

// const news = {
//   title: "Building Killer Robots Game Sehavior iOS With Fuzzy",
//   imgUrl: "/DemoImage/DemoNewsLandingImg.png",
//   author: "monalisa",
//   date: "02/10/2025",
//   content: [
//     "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim.",
//     "Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus.",
//     "Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper ultricies nisi.",
//     "Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing sem neque sed ipsum. Nam quam nunc, blandit vel, luctus pulvinar, hendrerit id, lorem. Maecenas nec odio et ante tincidunt tempus. Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt. Duis leo. Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Sed consequat, leo eget bibendum sodales, augue velit cursus nunc,"
//   ]
// };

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