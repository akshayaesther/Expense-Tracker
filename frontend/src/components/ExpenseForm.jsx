import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { Plus, Utensils, Car, ShoppingBag, Receipt, Film, HeartPulse, CircleDollarSign, Repeat2 } from 'lucide-react';
import api from '../api/axios';

const categories = [
  { name: 'Food',          icon: Utensils,         color: '#D97B29' },
  { name: 'Transport',     icon: Car,              color: '#4C7A8C' },
  { name: 'Shopping',      icon: ShoppingBag,      color: '#B5507A' },
  { name: 'Bills',         icon: Receipt,          color: '#6B5B95' },
  { name: 'Entertainment', icon: Film,             color: '#C9A227' },
  { name: 'Health',        icon: HeartPulse,       color: '#7C9473' },
  { name: 'Other',         icon: CircleDollarSign, color: '#A38F7D' },
];

const today = () => new Date().toISOString().split('T')[0];

const initialForm = { title: '', amount: '', category: 'Other', date: today(), note: '', isRecurring: false };

export default function ExpenseForm({ onAdded }) {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim())            errs.title  = 'Title is required';
    if (!form.amount || Number(form.amount) <= 0) errs.amount = 'Amount must be greater than 0';
    if (!form.date)                    errs.date   = 'Date is required';
    if (form.date && form.date > today()) errs.date = 'Date cannot be in the future';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      toast.error(Object.values(errs)[0]);
      return;
    }
    setSubmitting(true);
    try {
      await api.post('/expenses', { ...form, amount: Number(form.amount) });
      setForm(initialForm);
      setErrors({});
      onAdded();
      toast.success('Expense added!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add expense');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (field) =>
    `w-full bg-white/70 dark:bg-[#2A1F18]/70 border rounded-xl px-4 py-3 text-sm text-[#2B2420] dark:text-[#F0E6DC] placeholder-[#A99C8B] dark:placeholder-[#7A6B5C] focus:outline-none focus:ring-2 focus:ring-[#C08A28]/40 focus:border-[#C08A28] dark:focus:border-[#D4A64A] transition ${
      errors[field]
        ? 'border-[#C1481D] dark:border-[#E05A30]'
        : 'border-[#E8DFD1] dark:border-[#4A3D30]'
    }`;

  return (
    <form onSubmit={handleSubmit}
      className="bg-white/60 dark:bg-[#2A1F18]/80 backdrop-blur-xl border border-white/60 dark:border-[#4A3D30]/40 rounded-2xl p-5 shadow-lg shadow-orange-100/40 dark:shadow-black/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#F4B4C4] to-[#C08A28]" />

      <h3 className="font-display font-semibold text-lg mb-4 text-[#2B2420] dark:text-[#F0E6DC]">Add expense</h3>

      {/* Title + Amount */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
        <div>
          <input name="title" placeholder="What was it for?"
            value={form.title} onChange={handleChange}
            className={inputClass('title')} />
          {errors.title && <p className="text-[10px] text-[#C1481D] dark:text-[#E05A30] mt-1 pl-1">{errors.title}</p>}
        </div>
        <div>
          <input name="amount" type="number" min="0.01" step="0.01"
            placeholder="Amount (₹)" value={form.amount} onChange={handleChange}
            className={`${inputClass('amount')} font-mono`} />
          {errors.amount && <p className="text-[10px] text-[#C1481D] dark:text-[#E05A30] mt-1 pl-1">{errors.amount}</p>}
        </div>
      </div>

      {/* Category chips */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {categories.map(({ name, icon: Icon, color }) => (
          <button
            type="button" key={name}
            onClick={() => setForm(f => ({ ...f, category: name }))}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition"
            style={{
              borderColor:       form.category === name ? color : 'var(--tw-border-opacity, #E8DFD1)',
              backgroundColor:   form.category === name ? `${color}1A` : 'transparent',
              color:             form.category === name ? color : '#8A7B6C',
            }}
          >
            <Icon size={13} /> {name}
          </button>
        ))}
      </div>

      {/* Date + Note */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
        <div>
          <input name="date" type="date" value={form.date} onChange={handleChange}
            max={today()} className={inputClass('date')} />
          {errors.date && <p className="text-[10px] text-[#C1481D] dark:text-[#E05A30] mt-1 pl-1">{errors.date}</p>}
        </div>
        <input name="note" placeholder="Note (optional)" value={form.note}
          onChange={handleChange} className={inputClass('note')} />
      </div>

      {/* Recurring toggle */}
      <label className="flex items-center gap-2.5 mb-4 cursor-pointer group select-none w-fit">
        <div className="relative">
          <input type="checkbox" name="isRecurring" checked={form.isRecurring}
            onChange={handleChange} className="sr-only" />
          <div className={`w-9 h-5 rounded-full transition-colors ${form.isRecurring ? 'bg-[#C08A28] dark:bg-[#D4A64A]' : 'bg-[#E8DFD1] dark:bg-[#4A3D30]'}`} />
          <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.isRecurring ? 'translate-x-4' : ''}`} />
        </div>
        <div className="flex items-center gap-1.5 text-xs text-[#8A7B6C] dark:text-[#A89880] group-hover:text-[#C08A28] dark:group-hover:text-[#D4A64A] transition">
          <Repeat2 size={13} />
          Recurring monthly
        </div>
      </label>

      {/* Submit */}
      <button type="submit" disabled={submitting}
        className="w-full flex items-center justify-center gap-2 bg-[#C08A28] dark:bg-[#D4A64A] hover:bg-[#A8761F] dark:hover:bg-[#B88A30] text-white font-semibold text-sm py-3 rounded-xl transition disabled:opacity-60 disabled:cursor-not-allowed shadow-md shadow-[#C08A28]/20">
        {submitting
          ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          : <Plus size={16} />}
        {submitting ? 'Adding…' : 'Add expense'}
      </button>
    </form>
  );
}