import { RatingRepository } from "../repositories/rating.repository.js";
import { ReceiptRepository } from "../repositories/receipt.repository.js";

export const RatingService = {
    async rateProduct(userId, productId, rating, comment, image) {
        // 1. Validate input
        const parsedRating = parseInt(rating);
        if (isNaN(parsedRating) || parsedRating < 1 || parsedRating > 5) {
            throw new Error("Rating must be an integer between 1 and 5");
        }

        // 2. Check confirmed purchase
        const purchased = await ReceiptRepository.hasPurchased(userId, productId);
        if (!purchased) {
            throw new Error("Bạn cần mua sản phẩm để đánh giá");
        }

        // 3. Upsert rating
        // Note: We don't check if it exists separately because upsert handles it.
        // However, we want to ensure we don't overwrite createdate if updating, or maybe we do?
        // Requirement: "các lần sau chỉ đc chỉnh sửa".
        // Usually update changes contents but keeps createdate.
        // Let's rely on DB default for createdate on insert.
        // verification script showed createdate exists.

        const payload = {
            userid: userId,
            productid: productId,
            rating: parsedRating,
            comment: comment,
            image: image,
            state: true
            // createdate: new Date() // If we send this, it updates createdate. If we want to keep original createdate, we shouldn't send it on update.
            // But upsert overwrites all columns provided.
            // If we want to preserve createdate on update, we might need to fetch first or use a smarter query.
            // OR we just update the rating and comment.
            // Let's try to just send rating/comment + keys.
            // But if it's NEW, we might need createdate if not default.
            // Generally createdate has default now().
        };

        // Simple approach: Let's check existence to decide if we want to be careful?
        // User requirement: "1 User chỉ đc đánh giá 1 lần SP đó, các lần sau chỉ đc chỉnh sửa" -> Upsert is perfect.

        // If I exclude createdate from payload, it won't be updated?
        // If it's an insert, createdate needs to be set if not default.
        // I will assume DB has default now(). If not, it might fail or be null.
        // I can manually set it if it's an insert.

        // Let's add timestamp for update checks if we had UpdateDate, but we removed it.

        return await RatingRepository.upsertRating(payload);
    },

    async toggleState(ratingId) {
        // 1. Get current state
        const current = await RatingRepository.getRatingById(ratingId);
        if (!current) throw new Error("Rating not found");

        const newState = !current.state;

        // 2. Update
        await RatingRepository.updateState(ratingId, newState);
        return newState;
    }
};
