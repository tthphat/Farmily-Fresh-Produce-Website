"use client";
import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);

export const useCart = () => {
    const ctx = useContext(CartContext);
    if (!ctx) {
        throw new Error("useCart must be used inside CartProvider");
    }
    return ctx;
};

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([]);

    // Load from local storage on mount
    useEffect(() => {
        const storedCart = localStorage.getItem("cartItems");
        if (storedCart) {
            try {
                setCartItems(JSON.parse(storedCart));
            } catch (error) {
                console.error("Failed to parse cart items", error);
                setCartItems([]);
            }
        }
    }, []);

    // Save to local storage whenever cart changes
    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product, quantity = 1) => {
        setCartItems(prev => {
            const existingItemIndex = prev.findIndex(item => {
                if (item.product.productid && product.productid) {
                    return item.product.productid === product.productid;
                }
                if (item.product._id && product._id) {
                    return item.product._id === product._id;
                }
                if (item.product.id && product.id) {
                    return item.product.id === product.id;
                }
                return false;
            });
            if (existingItemIndex > -1) {
                const newCart = [...prev];
                newCart[existingItemIndex].quantity += quantity;
                return newCart;
            } else {
                return [...prev, { product, quantity, isSelected: true }];
            }
        });
    };

    const removeFromCart = (productId) => {
        setCartItems(prev => prev.filter(item => {
            const id = item.product.productid || item.product._id || item.product.id;
            return id !== productId;
        }));
    };

    const updateQuantity = (productId, newQuantity, maxQuantity) => {
        if (newQuantity < 1) {
					alert('Số lượng muốn chọn không hợp lệ!')
					return;
				}
				if (newQuantity > maxQuantity) {
					alert('Số lượng vượt quá tồn kho!')
					return;
				}
        setCartItems(prev => prev.map(item => {
            const id = item.product.productid || item.product._id || item.product.id;
            return id === productId ? { ...item, quantity: newQuantity } : item;
        }));
    };

    const toggleSelection = (productId) => {
        setCartItems(prev => prev.map(item => {
            const id = item.product.productid || item.product._id || item.product.id;
            return id === productId ? { ...item, isSelected: !item.isSelected } : item;
        }));
    };

    const toggleAllSelection = (isSelected) => {
        setCartItems(prev => prev.map(item => ({ ...item, isSelected })));
    };

    // Get selected items for checkout
    const getSelectedItems = () => {
        return cartItems.filter(item => item.isSelected);
    };

    // Clear cart or clear selected (after purchase)
    const clearCart = () => {
        setCartItems([]);
    };

    const removeSelected = () => {
        setCartItems(prev => prev.filter(item => !item.isSelected));
    };

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            toggleSelection,
            toggleAllSelection,
            getSelectedItems,
            clearCart,
            removeSelected
        }}>
            {children}
        </CartContext.Provider>
    );
}
