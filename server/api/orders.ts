// RAW KIGALI - Orders API Routes

import { Router } from 'express';
import { sendOrderNotification, sendOrderConfirmation } from '../services/email';
import { sendOrderSMS } from '../services/sms';

const router = Router();

/**
 * POST /api/orders
 * Create a new order
 */
router.post('/', async (req, res) => {
  try {
    const {
      customer_name,
      customer_phone,
      customer_email,
      delivery_address,
      delivery_district,
      items,
      subtotal,
      delivery_fee,
      total,
      payment_method,
    } = req.body;

    // Validate required fields
    if (!customer_name || !customer_phone || !items || !total) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
      });
    }

    // Generate order ID
    const orderId = `RAW-${Date.now()}`;

    // In production, save to Supabase
    const order = {
      id: orderId,
      customer_name,
      customer_phone,
      customer_email,
      delivery_address,
      delivery_district,
      items,
      subtotal,
      delivery_fee,
      total,
      payment_method,
      status: 'pending',
      created_at: new Date().toISOString(),
    };

    // Send notifications
    try {
      await sendOrderNotification(order);
      await sendOrderConfirmation(order);
      await sendOrderSMS(customer_phone, orderId);
    } catch (error) {
      console.error('Error sending notifications:', error);
      // Don't fail the order if notifications fail
    }

    res.json({
      success: true,
      data: order,
      message: 'Order created successfully',
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ success: false, error: 'Failed to create order' });
  }
});

/**
 * GET /api/orders/:orderId
 * Get order details
 */
router.get('/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params;

    // In production, fetch from Supabase
    const order = {
      id: orderId,
      status: 'confirmed',
      created_at: new Date().toISOString(),
    };

    res.json({ success: true, data: order });
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch order' });
  }
});

export default router;
