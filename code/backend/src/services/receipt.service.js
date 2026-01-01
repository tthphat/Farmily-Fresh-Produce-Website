import { UserRepository } from "../repositories/user.repository.js";
import { ReceiptRepository } from "../repositories/receipt.repository.js";

export const ReceiptService = {
    async getMyReceipts(userid, limit, offset) {
        return await UserRepository.getMyReceipts(userid, limit, offset);
    },

    async checkout(userId, checkoutData) {
        let {
            contactNo,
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

        // If no existing contactNo is provided, create a new contact
        if (!contactNo && receiver && address && phoneNumber) {
            const newContact = await UserRepository.createUserContact({
                userid: userId,
                receiver,
                address,
                phonenumber: phoneNumber,
                state: 'using'
            });
            contactNo = newContact.contactid;
        }

        if (!contactNo) {
            throw new Error("Missing delivery information (contactNo or address details)");
        }

        // 1. Create the Receipt
        const newReceipt = await ReceiptRepository.createReceipt({
            userid: userId,
            contactid: contactNo,
            shipcost: shipCost,
            totalmoney: totalMoney, // This assumes the totalMoney is calculated and passed from FE or previously validated
            usernote: userNote,
            svoucherid: sVoucherId,
            pvoucherid: pVoucherId,
            payingmethod: payingMethod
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
    }
}