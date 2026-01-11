import { UserRepository } from "../repositories/user.repository.js";
import { ReceiptRepository } from "../repositories/receipt.repository.js";

export const ReceiptService = {
    async getMyReceipts(userid, limit, offset) {
        return await UserRepository.getMyReceipts(userid, limit, offset);
    },

    async checkout(userId, checkoutData) {
        let {
            contactId,
            receiver,
            address,
            phoneNumber,
            shipCost,
            totalMoney,
            userNote,
            sVoucherId,
            pVoucherId,
            payingMethod,
            details
        } = checkoutData;

        // If no existing contactId is provided, create a new contact
        if (!contactId && receiver && address && phoneNumber) {
            const newContact = await UserRepository.createUserContact({
                userid: userId,
                receiver,
                address,
                phonenumber: phoneNumber,
                state: 'using'
            });
            contactId = newContact.contactid;
        }

        if (!contactId) {
            throw new Error("Missing delivery information (contactId or address details)");
        }

        // 1. Create the Receipt
        const newReceipt = await ReceiptRepository.createReceipt({
            userid: userId,
            contactid: contactId,
            shipcost: shipCost,
            totalmoney: totalMoney,
            usernote: userNote || null,
            shipvoucher: sVoucherId,
            productvoucher: pVoucherId,
            paymentmethod: payingMethod
            // createdate will be handled by default value in DB (NOW()) typically, but user schema has DEFAULT NOW()
        });

        if (!newReceipt) {
            throw new Error("Failed to create receipt");
        }

        // 2. Prepare Receipt Details
        const receiptDetails = details.map(item => ({
            receiptid: newReceipt.receiptid,
            productid: item.productId,
            buyamount: item.quantity,
            productcost: item.price // Store the price at the time of purchase
        }));

        // 3. Create Receipt Details
        await ReceiptRepository.createReceiptDetails(receiptDetails);

        return newReceipt;
    },

    // Admin: Get all receipts with optional state filter
    async getAllReceipts(limit, offset, state) {
        return await ReceiptRepository.getAllReceipts(limit, offset, state);
    },

    // Admin: Update receipt state
    async updateReceiptState(receiptId, newState) {
        return await ReceiptRepository.updateReceiptState(receiptId, newState);
    }
}