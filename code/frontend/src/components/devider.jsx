// components/PromoDivider.jsx
import Image from 'next/image';
import styles from '../style/devider.module.css';

// Đường dẫn ảnh cố định
// const DIVIDER_IMG_SRC = "../../public/images/Devider.png"; 
import deviderImage from '../../public/images/Devider.png';

const Divider = ({ className = "" }) => {
  return (
    <div className={`${styles.dividerContainer} ${className}`}>
      <Image
        src={deviderImage}
        alt="Quảng cáo giữa trang"
        
        // QUAN TRỌNG: Nhập kích thước gốc của file ảnh vào đây
        // Ví dụ: ảnh gốc của bạn là 1200x200 px
        // width={2270} 
        // height={240}
        
        // Class này sẽ giúp ảnh co giãn 100% width
        className={styles.bannerImg}
        
        // Nếu banner này nằm tít bên dưới (footer), không cần priority.
        // Nếu nằm ngay màn hình đầu tiên, thêm: priority={true}
      />
    </div>
  );
};

export default Divider;