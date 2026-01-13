// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";

// import authRoutes from "./routes/auth.routes.js";
// import userRoutes from "./routes/user.routes.js";
// import productRoutes from "./routes/product.routes.js";
// import receiptRoutes from "./routes/receipt.routes.js";
// import newsRoutes from "./routes/news.routes.js";
// import subscriptionRoutes from "./routes/subscription.routes.js";
// import productTypeRoutes from "./routes/product-type.routes.js";
// import aiRoutes from "./routes/ai.routes.js";
// import voucherRoutes from "./routes/voucher.routes.js";
// import paymentRoutes from "./routes/payment.routes.js";
// import cartRoutes from "./routes/cart.routes.js";
// import { errorHandler } from "./middlewares/error.middleware.js";
// import cookieParser from "cookie-parser";


// dotenv.config();

// const app = express();

// // app.use(cors());
// app.use(cors({
//     origin: "http://localhost:3000",
//     credentials: true,
// }));
// app.use(cookieParser());
// app.use(express.json());

// app.use("/api/auth", authRoutes);
// app.use("/api/users", userRoutes);
// app.use("/api/products", productRoutes);
// app.use("/api/receipts", receiptRoutes);
// app.use("/api/news", newsRoutes);
// app.use("/api/subscriptions", subscriptionRoutes);
// app.use("/api/product-types", productTypeRoutes);
// app.use("/api/ai", aiRoutes);
// app.use("/api/vouchers", voucherRoutes);
// app.use("/api/payment", paymentRoutes);
// app.use("/api/cart", cartRoutes);
// app.use(errorHandler);

// export default app;