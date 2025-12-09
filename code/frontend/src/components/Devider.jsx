import Image from 'next/image';
import '../style/Devider.css';
import deviderImage from '../../public/images/Devider.png';

const Divider = () => {
  return (
    <div className="dividerContainer">
      <Image
        src={deviderImage}
        alt="Quảng cáo giữa trang"
        className="bannerImg"
      />
    </div>
  );
};

export default Divider;
