// "use client";
// import { createContext, useContext, useEffect, useState } from "react";
// import { useAuth } from "./AuthContext";
// import { fetchCart, addToCartAPI, updateCartItemAPI, removeFromCartAPI, clearCartAPI } from "@/services/cart";
// import { toast } from "sonner"; // Assuming sonner is available for error handling

// const CartContext = createContext(null);

// export const useCart = () => {
//     const ctx = useContext(CartContext);
//     if (!ctx) {
//         throw new Error("useCart must be used inside CartProvider");
//     }
//     return ctx;
// };

// export function CartProvider({ children }) {
//     const [cartItems, setCartItems] = useState([]);
//     const { user } = useAuth();

//     // Initial load
//     useEffect(() => {
//         const loadCart = async () => {
//             if (user) {
//                 // Fetch from API
//                 try {
//                     const data = await fetchCart();
//                     // Process data to match internal structure
//                     // item from DB: { productid, quantity, subscription_frequency, product: {...} }
//                     // internal structure: { product: {...}, quantity, subscription_frequency, isSelected }
//                     const formattedDetails = data.map(item => ({
//                         product: item.product,
//                         quantity: item.quantity,
//                         subscription_frequency: item.subscription_frequency,
//                         isSelected: true // Default selection state on load
//                     }));
//                     setCartItems(formattedDetails);
//                 } catch (error) {
//                     console.error("Failed to load cart from API", error);
//                 }
//             } else {
//                 // Fetch from Local Storage for guest
//                 const storedCart = localStorage.getItem("cartItems");
//                 if (storedCart) {
//                     try {
//                         setCartItems(JSON.parse(storedCart));
//                     } catch (error) {
//                         console.error("Failed to parse cart items", error);
//                         setCartItems([]);
//                     }
//                 } else {
//                     setCartItems([]);
//                 }
//             }
//         };

//         loadCart();
//     }, [user]);

//     // Save to local storage for guest
//     useEffect(() => {
//         if (!user) {
//             localStorage.setItem("cartItems", JSON.stringify(cartItems));
//         }
//     }, [cartItems, user]);

//     const addToCart = async (product, quantity = 1, subscriptionFrequency = null) => {
//         const newItem = {
//             product,
//             quantity,
//             is_subscription: !!subscriptionFrequency,
//             subscription_frequency: subscriptionFrequency,
//             isSelected: true
//         };

//         if (user) {
//             // API Call
//             // Note: The backend uses Upsert based on (userid, productid).
//             // Current DB schema doesn't support multiple entries of same product with different frequencies.
//             // So if we add same product, it updates the existing entry.
//             // We need to calculate the new quantity if it exists, or just let DB handle existing quantity?
//             // Our addToCartAPI is Upsert with passed quantity. So we need to calculate 'total' quantity before sending if we want to accumulate?
//             // Wait, standard behavior for 'Add to Cart' button is usually "Add +1" or "Add +N".
//             // If item exists, we should probably fetch current qty?
//             // Easier: Update local state first to calculate new quantity, then send that to API.

//             // Find existing index
//             const existingItemIndex = cartItems.findIndex(item => item.product.productid === product.productid);
//             let finalQuantity = quantity;
//             let finalFrequency = subscriptionFrequency;

//             if (existingItemIndex > -1) {
//                 finalQuantity = cartItems[existingItemIndex].quantity + quantity;
//                 // If frequency changes, the last one wins due to DB constraint?
//                 // Or should we warn?
//                 // For now, let's assume the new frequency overrides if provided, or keeps old if not?
//                 // Let's use the new frequency if provided.
//                 if (subscriptionFrequency) finalFrequency = subscriptionFrequency;
//                 else finalFrequency = cartItems[existingItemIndex].subscription_frequency;
//             }

//             // Optimistic update
//             setCartItems(prev => {
//                 const index = prev.findIndex(item => item.product.productid === product.productid);
//                 if (index > -1) {
//                     const newCart = [...prev];
//                     newCart[index] = { ...newCart[index], quantity: finalQuantity, subscription_frequency: finalFrequency };
//                     return newCart;
//                 } else {
//                     return [...prev, newItem];
//                 }
//             });

//             try {
//                 await addToCartAPI(product.productid, finalQuantity, finalFrequency);
//             } catch (error) {
//                 console.error("Failed to sync add to cart", error);
//                 toast.error("Không thể thêm vào giỏ hàng");
//                 // Revert? (Complex without previous state snapshot, leaving for now)
//             }

//         } else {
//             // Local Storage Logic (unchanged mostly)
//             setCartItems(prev => {
//                 const existingItemIndex = prev.findIndex(item => {
//                     const idMatch = (item.product.productid && product.productid && item.product.productid === product.productid) ||
//                         (item.product._id && product._id && item.product._id === product._id) ||
//                         (item.product.id && product.id && item.product.id === product.id);

//                     const subMatch = (item.subscription_frequency || null) === (subscriptionFrequency || null);
//                     return idMatch && subMatch;
//                 });

//                 if (existingItemIndex > -1) {
//                     const newCart = [...prev];
//                     newCart[existingItemIndex] = {
//                         ...newCart[existingItemIndex],
//                         quantity: newCart[existingItemIndex].quantity + quantity
//                     };
//                     return newCart;
//                 } else {
//                     return [...prev, newItem];
//                 }
//             });
//         }
//     };

//     const removeFromCart = async (productId, subscriptionFrequency = null) => {
//         // Optimistic update
//         setCartItems(prev => prev.filter(item => {
//             const id = item.product.productid || item.product._id || item.product.id;
//             // For guest, filter by frequency too. For user, DB deletes by ProductID only anyway.
//             // To be consistent with DB constraint (only 1 product per user), we filter by ID primarily.
//             if (user) {
//                 return id !== productId;
//             }
//             const subFreq = item.subscription_frequency || null;
//             return !(id === productId && subFreq === (subscriptionFrequency || null));
//         }));

//         if (user) {
//             try {
//                 await removeFromCartAPI(productId);
//             } catch (error) {
//                 console.error("Failed to remove from cart", error);
//                 // toast.error("Remove failed");
//             }
//         }
//     };

//     const updateQuantity = async (productId, newQuantity, maxQuantity, subscriptionFrequency = null) => {
//         if (newQuantity < 1) {
//             alert('Số lượng muốn chọn không hợp lệ!')
//             return;
//         }
//         if (newQuantity > maxQuantity) {
//             alert('Số lượng vượt quá tồn kho!')
//             return;
//         }

//         // Optimistic
//         setCartItems(prev => prev.map(item => {
//             const id = item.product.productid || item.product._id || item.product.id;
//             // Ensure strict matching for local, loose for DB?
//             // If user, we match by ID.
//             if (user) {
//                 if (id === productId) return { ...item, quantity: newQuantity };
//                 return item;
//             }
//             const subFreq = item.subscription_frequency || null;
//             if (id === productId && subFreq === (subscriptionFrequency || null)) {
//                 return { ...item, quantity: newQuantity };
//             }
//             return item;
//         }));

//         if (user) {
//             try {
//                 // Note: We need the frequency here. If we are updating quantity, we probably keep same frequency.
//                 // We need to find the item to get its frequency?
//                 // Or we pass it from the UI component? UI component passes it.
//                 await updateCartItemAPI(productId, newQuantity, subscriptionFrequency);
//             } catch (error) {
//                 console.error("Failed to update cart quantity", error);
//             }
//         }
//     };

//     const toggleSelection = (productId, subscriptionFrequency = null) => {
//         setCartItems(prev => prev.map(item => {
//             const id = item.product.productid || item.product._id || item.product.id;
//             if (user) {
//                 if (id === productId) return { ...item, isSelected: !item.isSelected };
//                 return item;
//             }
//             const subFreq = item.subscription_frequency || null;
//             if (id === productId && subFreq === (subscriptionFrequency || null)) {
//                 return { ...item, isSelected: !item.isSelected };
//             }
//             return item;
//         }));
//     };

//     const toggleAllSelection = (isSelected) => {
//         setCartItems(prev => prev.map(item => ({ ...item, isSelected })));
//     };

//     // Get selected items for checkout
//     const getSelectedItems = () => {
//         return cartItems.filter(item => item.isSelected);
//     };

//     // Clear cart or clear selected (after purchase)
//     const clearCart = async () => {
//         setCartItems([]);
//         if (user) {
//             try {
//                 await clearCartAPI();
//             } catch (error) {
//                 console.error("Failed to clear cart", error);
//             }
//         } else {
//             localStorage.removeItem("cartItems");
//         }
//     };

//     const removeSelected = async () => {
//         // Logic: Find selected items, remove them.
//         // For API, we have to remove one by one (or add bulk remove endpoint).
//         // Current API: one by one.
//         const selected = cartItems.filter(item => item.isSelected);

//         // Optimistic
//         setCartItems(prev => prev.filter(item => !item.isSelected));

//         if (user) {
//             // Parallel requests
//             try {
//                 await Promise.all(selected.map(item => removeFromCartAPI(item.product.productid)));
//             } catch (error) {
//                 console.error("Failed to remove selected from API", error);
//             }
//         }
//     };

//     return (
//         <CartContext.Provider value={{
//             cartItems,
//             addToCart,
//             removeFromCart,
//             updateQuantity,
//             toggleSelection,
//             toggleAllSelection,
//             getSelectedItems,
//             clearCart,
//             removeSelected
//         }}>
//             {children}
//         </CartContext.Provider>
//     );
// }
