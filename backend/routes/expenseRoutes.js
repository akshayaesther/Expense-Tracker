import express from 'express';
import {
  createExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
  getSummary,
  exportExpenses
} from '../controllers/expenseController.js';
import { getSpendingTrend, getMonthComparison } from '../controllers/analyticsController.js';
import protect from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.post('/', createExpense);
router.get('/', getExpenses);
router.get('/summary', getSummary);
router.get('/export', exportExpenses);

// Analytics routes — MUST be declared before /:id to avoid param collision
router.get('/analytics/trend', getSpendingTrend);
router.get('/analytics/comparison', getMonthComparison);

router.put('/:id', updateExpense);
router.delete('/:id', deleteExpense);

export default router;