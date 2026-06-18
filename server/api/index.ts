// RAW KIGALI - API Routes Registry

import { Router } from 'express';
import productsRouter from './products';
import ordersRouter from './orders';
import paymentRouter from './payment';
import contactRouter from './contact';
import customOrdersRouter from './custom-orders';
import waitlistRouter from './waitlist';

const router = Router();

// Mount all API routes
router.use('/products', productsRouter);
router.use('/orders', ordersRouter);
router.use('/payment', paymentRouter);
router.use('/contact', contactRouter);
router.use('/custom-orders', customOrdersRouter);
router.use('/waitlist', waitlistRouter);

// Health check
router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

export default router;
