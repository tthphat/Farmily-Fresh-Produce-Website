import CartPage from '@/components/cart/CartPage';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

export const metadata = {
    title: 'Giỏ hàng - Farmily',
    description: 'Giỏ hàng của bạn',
};

export default function Page() {
	return (
		<div>
			<Header />
			<CartPage />;
			<Footer />
		</div>
	)
}
