// RAW KIGALI - Custom Orders API Routes

import { Router } from 'express';
import { sendCustomOrderNotification } from '../services/email';

const router = Router();

/**
 * POST /api/custom-orders
 * Submit a custom order request
 */
router.post('/', async (req, res) => {
  try {
    const {
      name,
      phone,
      item_type,
      description,
      timeline,
      budget,
      reference_images,
    } = req.body;

    if (!name || !phone || !item_type || !description) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
      });
    }

    // In production, save to Supabase
    const customOrder = {
      id: `CUSTOM-${Date.now()}`,
      name,
      phone,
      item_type,
      description,
      timeline,
      budget,
      reference_images: reference_images || [],
      status: 'pending',
      created_at: new Date().toISOString(),
    };

    // Send notification to founder
    try {
      await sendCustomOrderNotification(customOrder);
    } catch (error) {
      console.error('Error sending custom order notification:', error);
    }

    res.json({
      success: true,
      data: customOrder,
      message: 'Custom order submitted successfully',
    });
  } catch (error) {
    console.error('Error submitting custom order:', error);
    res.status(500).json({ success: false, error: 'Failed to submit custom order' });
  }
});

export default router;
