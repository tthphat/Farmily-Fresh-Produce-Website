
import payos from '../config/payos.config.js';
import { ReceiptRepository } from '../repositories/receipt.repository.js';

export const createPaymentLink = async (req, res) => {
    try {
        console.log("PayOS controller instance:", payos);
        const { orderCode, amount, description, buyerName, buyerPhone, buyerAddress, items } = req.body;

        if (!orderCode || !amount) {
            return res.status(400).json({ error: "Missing required params: orderCode, amount" });
        }

        // PayOS requires orderCode to be a number (integer)
        // Ensure orderCode is numeric. If receiptId is UUID, this will fail and we need a mapping strategy.
        const numericOrderCode = Number(orderCode);
        if (isNaN(numericOrderCode)) {
            return res.status(400).json({ error: "orderCode must be a number for PayOS. Please contact admin if Order ID is not numeric." });
        }

        const body = {
            orderCode: numericOrderCode,
            amount: amount,
            description: description || `Thanh toan don hang ${orderCode}`,
            cancelUrl: "http://localhost:3000/cart",
            returnUrl: `http://localhost:3000/checkout/success?orderCode=${orderCode}`,
            buyerName: buyerName,
            buyerPhone: buyerPhone,
            buyerAddress: buyerAddress,
            items: items
        };

        // Try to find the correct method
        let paymentLinkData;
        if (typeof payos.createPaymentLink === 'function') {
            paymentLinkData = await payos.createPaymentLink(body);
        } else if (payos.paymentRequests && typeof payos.paymentRequests.create === 'function') {
            console.log("Using payos.paymentRequests.create");
            paymentLinkData = await payos.paymentRequests.create(body);
        } else {
            console.error("PayOS method not found. Available keys:", Object.keys(payos));
            if (payos.paymentRequests) console.error("PaymentRequests keys:", Object.keys(payos.paymentRequests));
            // Inspect prototype of paymentRequests if possible
            return res.status(500).json({ error: "PayOS createPaymentLink method missing" });
        }

        res.json({
            checkoutUrl: paymentLinkData.checkoutUrl,
            qrCode: paymentLinkData.qrCode,
            paymentLinkId: paymentLinkData.paymentLinkId
        });

    } catch (error) {
        console.error("Create Payment ERROR:", error);
        res.status(500).json({ error: error.message });
    }
};

export const receiveWebhook = async (req, res) => {
    try {
        console.log("Webhook received:", req.body);
        const webhookData = payos.verifyPaymentWebhookData(req.body);

        if (webhookData.code === "00") {
            const orderCode = webhookData.data.orderCode;
            // Update database status to 'đã thanh toán'
            await ReceiptRepository.updateReceiptStatus(orderCode, 'đã thanh toán');

            console.log(`Payment success for Order ${orderCode}`);
        }

        res.json({ success: true });

    } catch (error) {
        console.error("Webhook Error:", error);
        res.status(500).json({ error: error.message });
    }
};

export const getPaymentStatus = async (req, res) => {
    try {
        const { orderCode } = req.params;
        if (!orderCode) {
            return res.status(400).json({ error: "Missing orderCode" });
        }

        let paymentInfo;
        // Use the same logic as createPaymentLink to find the method
        if (typeof payos.getPaymentLinkInformation === 'function') {
            paymentInfo = await payos.getPaymentLinkInformation(orderCode);
        } else if (payos.paymentRequests && typeof payos.paymentRequests.get === 'function') {
            paymentInfo = await payos.paymentRequests.get(orderCode);
        } else {
            // Fallback: Check DB directly if SDK fails
            // const receipt = await ReceiptRepository.getReceiptById(orderCode);
            // return res.json({ status: receipt.receipt_state === 'đã thanh toán' ? 'PAID' : 'PENDING' });

            return res.status(500).json({ error: "PayOS getPaymentLinkInformation method missing" });
        }

        res.json({
            status: paymentInfo.status, // "PAID", "PENDING", ...
            amount: paymentInfo.amount,
            transactions: paymentInfo.transactions
        });

    } catch (error) {
        console.error("Get Payment Status ERROR:", error);
        res.status(500).json({ error: error.message });
    }
};
