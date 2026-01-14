import Image from 'next/image';
import styles from '../style/Devider.css';
import Link from 'next/link';
import deviderImage from '../../public/images/Devider.png';

const Divider = () => {
  return (
    <Link href={'/product'} className="dividerContainer">
      <Image
        src={deviderImage}
        alt="Quảng cáo giữa trang"
        className="bannerImg"
      />
    </Link>
  );
};

export default Divider;
