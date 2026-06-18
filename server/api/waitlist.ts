// RAW KIGALI - Waitlist API Routes

import { Router } from 'express';

const router = Router();

/**
 * POST /api/waitlist
 * Add email to waitlist
 */
router.post('/', async (req, res) => {
  try {
    const { email, drop_id } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        error: 'Email is required',
      });
    }

    // In production, save to Supabase
    const waitlistEntry = {
      id: `WAITLIST-${Date.now()}`,
      email,
      drop_id: drop_id || null,
      created_at: new Date().toISOString(),
    };

    res.json({
      success: true,
      data: waitlistEntry,
      message: 'Added to waitlist successfully',
    });
  } catch (error) {
    console.error('Error adding to waitlist:', error);
    res.status(500).json({ success: false, error: 'Failed to add to waitlist' });
  }
});

/**
 * GET /api/waitlist/:email
 * Check if email is on waitlist
 */
router.get('/:email', async (req, res) => {
  try {
    const { email } = req.params;

    // In production, query from Supabase
    const isOnWaitlist = false; // Mock

    res.json({
      success: true,
      data: { email, isOnWaitlist },
    });
  } catch (error) {
    console.error('Error checking waitlist:', error);
    res.status(500).json({ success: false, error: 'Failed to check waitlist' });
  }
});

export default router;
