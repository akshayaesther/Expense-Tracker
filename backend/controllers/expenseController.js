import Expense from '../models/Expense.js';
import { Parser } from '@json2csv/plainjs';

export const createExpense = async (req, res, next) => {
  try {
    const { title, amount, category, date, note, isRecurring } = req.body;

    // Compute nextDue one month ahead if recurring
    let nextDue;
    if (isRecurring && date) {
      const d = new Date(date);
      d.setMonth(d.getMonth() + 1);
      nextDue = d;
    }

    const expense = await Expense.create({
      user: req.userId,
      title,
      amount,
      category,
      date,
      note,
      isRecurring: Boolean(isRecurring),
      nextDue
    });
    res.status(201).json(expense);
  } catch (err) {
    next(err);
  }
};

export const getExpenses = async (req, res, next) => {
  try {
    const { search, category, startDate, endDate, page = 1, limit = 10 } = req.query;

    const query = { user: req.userId };

    // Search by title or note
    if (search && search.trim()) {
      query.$or = [
        { title: { $regex: search.trim(), $options: 'i' } },
        { note: { $regex: search.trim(), $options: 'i' } }
      ];
    }

    // Category filter
    if (category && category !== 'All') {
      query.category = category;
    }

    // Date range filter
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        query.date.$lte = end;
      }
    }

    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit) || 10));
    const skip = (pageNum - 1) * limitNum;

    const [expenses, total] = await Promise.all([
      Expense.find(query).sort({ date: -1 }).skip(skip).limit(limitNum),
      Expense.countDocuments(query)
    ]);

    res.json({
      expenses,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum)
    });
  } catch (err) {
    next(err);
  }
};

export const updateExpense = async (req, res, next) => {
  try {
    const expense = await Expense.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      req.body,
      { new: true, runValidators: true }
    );
    if (!expense) return res.status(404).json({ message: 'Expense not found' });
    res.json(expense);
  } catch (err) {
    next(err);
  }
};

export const deleteExpense = async (req, res, next) => {
  try {
    const expense = await Expense.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });
    if (!expense) return res.status(404).json({ message: 'Expense not found' });
    res.json({ message: 'Expense deleted' });
  } catch (err) {
    next(err);
  }
};

export const getSummary = async (req, res, next) => {
  try {
    const expenses = await Expense.find({ user: req.userId });
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    const byCategory = {};
    expenses.forEach(e => {
      byCategory[e.category] = (byCategory[e.category] || 0) + e.amount;
    });
    res.json({ total, byCategory });
  } catch (err) {
    next(err);
  }
};

export const exportExpenses = async (req, res, next) => {
  try {
    const expenses = await Expense.find({ user: req.userId }).sort({ date: -1 });

    if (expenses.length === 0) {
      return res.status(404).json({ message: 'No expenses to export' });
    }

    const data = expenses.map(e => ({
      Title: e.title,
      Amount: e.amount,
      Category: e.category,
      Date: new Date(e.date).toLocaleDateString('en-IN'),
      Note: e.note || '',
      Recurring: e.isRecurring ? 'Yes' : 'No',
      'Created At': new Date(e.createdAt).toLocaleDateString('en-IN')
    }));

    const parser = new Parser();
    const csv = parser.parse(data);

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="expenses-${new Date().toISOString().split('T')[0]}.csv"`);
    res.send(csv);
  } catch (err) {
    next(err);
  }
};