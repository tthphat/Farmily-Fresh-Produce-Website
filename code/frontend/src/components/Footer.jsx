import '../style/Footer.css';
import Image from 'next/image';
import logo from '../../public/logo/Farmily.png';
import paint from '../../public/images/vegePaint.png';

export default function Footer({ className = "" }) {
    return (
        <div>
            <footer>
                <div className='icon-decs'>
                    {/* Add content or icons here */}
                    <div style={{display: 'inline-block'}}>
                        <div style={{display: 'flex'}}>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ flex: 1 }}> {/* img */}
                                    <img
                                        src="/logo/Farmily.png"
                                        alt="Farmily logo"
                                        style={{ width: '100%', maxHeight: '4rem', objectFit: 'contain', display: 'block' }}
                                    />
                                </div>
                                <p style={{ color: '#777777', flex: 1, margin: 0 }}>
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua
                                </p>
                            </div>
                            <div>
                                <Image src={paint} alt="vege paint" width={200} height={120} style={{ objectFit: 'contain' }} />
                            </div>
                        </div>
                    </div>
                </div>
                <div className='footer-info'>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                        <div>
                            <span style={{ color: 'green', fontWeight: 'bold' }}>Địa chỉ trụ sở</span>
                            <p style={{color: '#777777'}}>Lorem ipsum dolor sit amet, consectetuer adipiscing elit</p>
                        </div>
                        <div>
                            <span style={{ color: 'green', fontWeight: 'bold' }}>Số điện thoại liên lạc</span>
                            <p style={{color: '#777777'}}>0987654321</p>
                        </div>
                        <div>
                            <span style={{ color: 'green', fontWeight: 'bold' }}>Mail</span>
                            <p style={{color: '#777777'}}>thisismail@store.farmily.com</p>
                        </div>
                    </div>
                    <div>
                        <span style={{ color: 'green', fontWeight: 'bold' }}>Chính sách</span>
                        <ul>
                            <li><a href="#">Thông tin giao hàng</a></li>
                            <li><a href="#">Chính sách bảo mật</a></li>
                            <li><a href="#">Chính sách giao hàng</a></li>
                            <li><a href="#">Thanh toán an toàn</a></li>
                            <li><a href="#">Chính sách hoàn trả</a></li>
                        </ul>
                    </div>
                    <div>
                        <span style={{ color: 'green', fontWeight: 'bold' }}>Trang liên kết</span>
                        <ul>
                            <li><a href="">Trang chủ</a></li>
                            <li><a href="">Sản phẩm</a></li>
                            <li><a href="">Tin tức</a></li>
                            <li><a href="">Liên lạc</a></li>
                        </ul>
                    </div>
                    <div className='addresses'>
                        <span style={{ color: 'green', fontWeight: 'bold' }}>Các chi nhánh cửa hàng</span>
                        <ul className='franchise'>
                            <li>Lorem ipsum dolor sit amet, consecteruser adipiscing elit 1</li>
                            <li>Lorem ipsum dolor sit amet, consecteruser adipiscing elit 2</li>
                            <li>Lorem ipsum dolor sit amet, consecteruser adipiscing elit 3</li>
                        </ul>
                    </div>
                </div>
                <div className="footer-copyright">
                    © Designed and created by <span style={{ color: 'green', fontWeight: 'bold' }}>Farmily</span>
                </div>
            </footer>
        </div>
    );
}