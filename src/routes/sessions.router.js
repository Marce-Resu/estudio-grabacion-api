import { Router } from 'express';

const router = Router();

router.post('/login', (req, res) => {
  res.status(501).json({ status: 'info', message: 'Auth pendiente de implementación' });
});

export default router;