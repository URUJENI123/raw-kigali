// RAW KIGALI - Payment API Routes

import { Router } from 'express';
import { initializePayment, verifyPayment } from '../services/payment';

const router = Router();

/**
 * POST /api/payment/initialize
 * Initialize a payment transaction
 */
router.post('/initialize', async (req, res) => {
  try {
    const {
      amount,
      customer_email,
      customer_name,
      customer_phone,
      order_id,
      payment_method,
    } = req.body;

    if (!amount || !customer_email || !customer_name || !order_id) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
      });
    }

    const result = await initializePayment({
      amount,
      customer_email,
      customer_name,
      customer_phone,
      order_id,
      payment_method: payment_method || 'card',
    });

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('Error initializing payment:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to initialize payment',
    });
  }
});

/**
 * POST /api/payment/verify
 * Verify a payment transaction
 */
router.post('/verify', async (req, res) => {
  try {
    const { transaction_id } = req.body;

    if (!transaction_id) {
      return res.status(400).json({
        success: false,
        error: 'Transaction ID required',
      });
    }

    const result = await verifyPayment(transaction_id);

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('Error verifying payment:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to verify payment',
    });
  }
});

export default router;
