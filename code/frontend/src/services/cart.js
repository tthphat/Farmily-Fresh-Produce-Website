// const API_URL = '/api/cart';

// export const fetchCart = async () => {
//     try {
//         const response = await fetch(API_URL, {
//             credentials: 'include'
//         });
//         if (!response.ok) throw new Error('Failed to fetch cart');
//         return await response.json();
//     } catch (error) {
//         console.error('Error fetching cart:', error);
//         return [];
//     }
// };

// export const addToCartAPI = async (productid, quantity, subscription_frequency) => {
//     try {
//         const response = await fetch(`${API_URL}/add`, {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             credentials: 'include',
//             body: JSON.stringify({
//                 productid,
//                 quantity,
//                 subscription_frequency
//             })
//         });
//         if (!response.ok) throw new Error('Failed to add to cart');
//         return await response.json();
//     } catch (error) {
//         console.error('Error adding to cart:', error);
//         throw error;
//     }
// };

// export const updateCartItemAPI = async (productid, quantity, subscription_frequency) => {
//     try {
//         const response = await fetch(`${API_URL}/update`, {
//             method: 'PUT',
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             credentials: 'include',
//             body: JSON.stringify({
//                 productid,
//                 quantity,
//                 subscription_frequency
//             })
//         });
//         if (!response.ok) throw new Error('Failed to update cart item');
//         return await response.json();
//     } catch (error) {
//         console.error('Error updating cart item:', error);
//         throw error;
//     }
// };

// export const removeFromCartAPI = async (productid) => {
//     try {
//         const response = await fetch(`${API_URL}/remove?productid=${productid}`, {
//             method: 'DELETE',
//             credentials: 'include'
//         });
//         if (!response.ok) throw new Error('Failed to remove from cart');
//         return await response.json();
//     } catch (error) {
//         console.error('Error removing from cart:', error);
//         throw error;
//     }
// };

// export const clearCartAPI = async () => {
//     try {
//         const response = await fetch(`${API_URL}/clear`, {
//             method: 'DELETE',
//             credentials: 'include'
//         });
//         if (!response.ok) throw new Error('Failed to clear cart');
//         return await response.json();
//     } catch (error) {
//         console.error('Error clearing cart:', error);
//         throw error;
//     }
// };
