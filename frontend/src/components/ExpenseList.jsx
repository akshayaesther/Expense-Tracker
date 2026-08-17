import { toast } from 'react-hot-toast';
import {
  Trash2, Utensils, Car, ShoppingBag, Receipt, Film, HeartPulse, CircleDollarSign, Repeat2
} from 'lucide-react';
import api from '../api/axios';
import SkeletonCard from './SkeletonCard';

const categoryMeta = {
  Food:          { icon: Utensils,         color: '#D97B29' },
  Transport:     { icon: Car,              color: '#4C7A8C' },
  Shopping:      { icon: ShoppingBag,      color: '#B5507A' },
  Bills:         { icon: Receipt,          color: '#6B5B95' },
  Entertainment: { icon: Film,             color: '#C9A227' },
  Health:        { icon: HeartPulse,       color: '#7C9473' },
  Other:         { icon: CircleDollarSign, color: '#A38F7D' },
};

export default function ExpenseList({ expenses, onChanged, loading }) {
  const handleDelete = async (id) => {
    try {
      await api.delete(`/expenses/${id}`);
      onChanged();
      toast.success('Expense deleted');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete expense');
    }
  };

  if (loading) {
    return (
      <div className="space-y-2">
        {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  if (expenses.length === 0) {
    return (
      <div className="text-center py-12 text-[#8A7B6C] dark:text-[#A89880] text-sm">
        <div className="text-4xl mb-3">📭</div>
        <p className="font-medium">No expenses found</p>
        <p className="text-xs mt-1 text-[#A99C8B] dark:text-[#7A6B5C]">Try adjusting your filters or add a new expense above.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {expenses.map(exp => {
        const meta = categoryMeta[exp.category] || categoryMeta.Other;
        const Icon = meta.icon;
        return (
          <div key={exp._id}
            className="flex justify-between items-center bg-white/60 dark:bg-[#2A1F18]/70 backdrop-blur-xl border border-white/60 dark:border-[#4A3D30]/40 rounded-xl p-3.5 group shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${meta.color}1A` }}>
                <Icon size={17} color={meta.color} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="font-medium text-sm text-[#2B2420] dark:text-[#F0E6DC] truncate max-w-[160px] sm:max-w-[260px]">
                    {exp.title}
                  </p>
                  {exp.isRecurring && (
                    <span className="flex-shrink-0 flex items-center gap-0.5 text-[10px] font-medium text-[#C08A28] dark:text-[#D4A64A] bg-[#C08A28]/10 dark:bg-[#D4A64A]/15 px-1.5 py-0.5 rounded-full">
                      <Repeat2 size={10} /> recurring
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#8A7B6C] dark:text-[#A89880] mt-0.5">
                  {exp.category} · {new Date(exp.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' })}
                  {exp.note && <span className="ml-1.5 text-[#A99C8B] dark:text-[#7A6B5C]">· {exp.note}</span>}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 ml-3">
              <span className="font-mono font-semibold text-sm text-[#2B2420] dark:text-[#F0E6DC]">
                ₹{Number(exp.amount).toLocaleString('en-IN')}
              </span>
              <button onClick={() => handleDelete(exp._id)}
                className="opacity-0 group-hover:opacity-100 text-[#A99C8B] dark:text-[#7A6B5C] hover:text-[#C1481D] dark:hover:text-[#E05A30] transition">
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}