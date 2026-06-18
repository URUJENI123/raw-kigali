// RAW KIGALI - Contact API Routes

import { Router } from 'express';
import { sendContactNotification } from '../services/email';

const router = Router();

/**
 * POST /api/contact
 * Submit a contact form
 */
router.post('/', async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      subject,
      message,
    } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
      });
    }

    // In production, save to Supabase
    const contact = {
      id: `CONTACT-${Date.now()}`,
      name,
      email,
      phone,
      subject,
      message,
      created_at: new Date().toISOString(),
    };

    // Send notification to founder
    try {
      await sendContactNotification(contact);
    } catch (error) {
      console.error('Error sending contact notification:', error);
    }

    res.json({
      success: true,
      data: contact,
      message: 'Message sent successfully',
    });
  } catch (error) {
    console.error('Error submitting contact form:', error);
    res.status(500).json({ success: false, error: 'Failed to submit form' });
  }
});

export default router;
