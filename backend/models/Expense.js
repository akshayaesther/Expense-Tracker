import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  amount: {
    type: Number,
    required: [true, 'Amount is required'],
    min: [0.01, 'Amount must be greater than zero']
  },
  category: {
    type: String,
    enum: {
      values: ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Other'],
      message: '{VALUE} is not a valid category'
    },
    default: 'Other'
  },
  date: {
    type: Date,
    required: [true, 'Date is required'],
    validate: {
      validator: function (v) {
        const today = new Date();
        today.setHours(23, 59, 59, 999);
        return v <= today;
      },
      message: 'Date cannot be in the future'
    },
    default: Date.now
  },
  note: { type: String, maxlength: [500, 'Note cannot exceed 500 characters'] },
  isRecurring: { type: Boolean, default: false },
  nextDue: { type: Date }
}, { timestamps: true });

export default mongoose.model('Expense', expenseSchema);