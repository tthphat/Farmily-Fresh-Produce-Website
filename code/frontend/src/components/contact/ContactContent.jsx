import Image from 'next/image';
import map from '../../../public/images/mapContactPage.png';
import '../../style/contact/ContactContent.css';
import SocialMediaCard from './SocialMediaCard';
import Members from './Members'


// This is a body of Contact page
export default function ContactContent() {
    return (
        <main className="contact-container">
            <div className="contact">
                <div style={{ padding: '1rem' }}>
                    <Image 
                        src={map}
                        alt="Map" 
                        width={300} 
                        height={200} 
                        style={{ objectFit: 'contain' }} 
                    />
                </div>
                <SocialMediaCard />
            </div>
            <div style={{fontWeight: 'bold', fontSize: '1.5rem', marginTop: '1rem', marginBottom: '1rem'}}>Ban phát triển</div>
            <Members/>
     </main>
    );
}