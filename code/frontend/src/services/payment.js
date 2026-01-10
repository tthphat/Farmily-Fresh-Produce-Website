
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const createPaymentLink = async (paymentData) => {
    try {
        const response = await fetch(`${API_URL}/payment/create-payment-link`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(paymentData),
        });

        if (!response.ok) {
            const error = await response.json();
            const errorMessage = error.message || error.error || 'Failed to create payment link';
            console.error("Payment API Error Details:", error);
            throw new Error(errorMessage);
        }

        return await response.json();
    } catch (error) {
        console.error("Payment Error:", error);
        throw error;
    }
};

export const getPaymentStatus = async (orderCode) => {
    try {
        const response = await fetch(`${API_URL}/payment/${orderCode}`, {
            method: 'GET',
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to get payment status');
        }

        return await response.json();
    } catch (error) {
        throw error;
    }
};
