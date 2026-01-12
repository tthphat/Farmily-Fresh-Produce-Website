
import express from 'express';
import * as paymentController from '../controllers/payment.controller.js';

const router = express.Router();

router.post('/create-payment-link', paymentController.createPaymentLink);
router.get('/:orderCode', paymentController.getPaymentStatus);
router.post('/webhook', paymentController.receiveWebhook);

export default router;
