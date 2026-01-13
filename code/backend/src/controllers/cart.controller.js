// import { CartService } from "../services/cart.service.js";

// export const CartController = {
//     async getCart(req, res, next) {
//         try {
//             const { userid } = req.user;
//             const cart = await CartService.getCart(userid);
//             res.json(cart);
//         } catch (err) {
//             next(err);
//         }
//     },

//     async addToCart(req, res, next) {
//         try {
//             const { userid } = req.user;
//             // req.body should contain { productid, quantity, subscription_frequency }
//             const item = req.body;
//             const result = await CartService.addToCart(userid, item);
//             res.json(result);
//         } catch (err) {
//             next(err);
//         }
//     },

//     async updateItem(req, res, next) {
//         try {
//             const { userid } = req.user;
//             const { productid, quantity, subscription_frequency } = req.body;
//             const result = await CartService.updateItem(userid, productid, quantity, subscription_frequency);
//             res.json(result);
//         } catch (err) {
//             next(err);
//         }
//     },

//     async removeItem(req, res, next) {
//         try {
//             const { userid } = req.user;
//             const { productid } = req.query; // Usually delete passed via query or param
//             if (!productid) {
//                 return res.status(400).json({ message: "Product ID is required" });
//             }
//             await CartService.removeItem(userid, productid);
//             res.json({ success: true });
//         } catch (err) {
//             next(err);
//         }
//     },

//     async clearCart(req, res, next) {
//         try {
//             const { userid } = req.user;
//             await CartService.clearCart(userid);
//             res.json({ success: true });
//         } catch (err) {
//             next(err);
//         }
//     }
// };
