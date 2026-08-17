import { useState, useEffect, useRef } from 'react';
import { Search, X, ChevronDown } from 'lucide-react';

const CATEGORIES = ['All', 'Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Other'];

const PRESETS = [
  { label: 'All time', value: 'all' },
  { label: 'This month', value: 'this_month' },
  { label: 'Last month', value: 'last_month' },
  { label: 'Custom range', value: 'custom' },
];

function getPresetDates(preset) {
  const now = new Date();
  if (preset === 'this_month') {
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    return {
      startDate: start.toISOString().split('T')[0],
      endDate: end.toISOString().split('T')[0]
    };
  }
  if (preset === 'last_month') {
    const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const end = new Date(now.getFullYear(), now.getMonth(), 0);
    return {
      startDate: start.toISOString().split('T')[0],
      endDate: end.toISOString().split('T')[0]
    };
  }
  return { startDate: '', endDate: '' };
}

export default function SearchFilters({ filters, onChange }) {
  const [localSearch, setLocalSearch] = useState(filters.search || '');
  const [preset, setPreset] = useState('all');
  const debounceRef = useRef(null);

  // Debounce search input (300ms)
  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      onChange({ ...filters, search: localSearch });
    }, 300);
    return () => clearTimeout(debounceRef.current);
  }, [localSearch]); // eslint-disable-line

  const handleCategory = (cat) => onChange({ ...filters, category: cat });

  const handlePreset = (p) => {
    setPreset(p);
    if (p !== 'custom') {
      const { startDate, endDate } = getPresetDates(p);
      onChange({ ...filters, startDate, endDate });
    }
  };

  const handleCustomDate = (field, val) => {
    onChange({ ...filters, [field]: val });
  };

  const clearAll = () => {
    setLocalSearch('');
    setPreset('all');
    onChange({ search: '', category: 'All', startDate: '', endDate: '' });
  };

  const hasActiveFilters = localSearch || filters.category !== 'All' || filters.startDate || filters.endDate;

  const inputClass = "bg-white/70 dark:bg-[#2A1F18]/70 border border-[#E8DFD1] dark:border-[#4A3D30] text-[#2B2420] dark:text-[#F0E6DC] placeholder-[#A99C8B] dark:placeholder-[#7A6B5C] focus:outline-none focus:ring-2 focus:ring-[#C08A28]/40 focus:border-[#C08A28] dark:focus:border-[#D4A64A] transition rounded-xl text-sm px-3 py-2";

  return (
    <div className="mb-4 space-y-3">
      {/* Search + Preset row */}
      <div className="flex flex-wrap gap-2 items-center">
        {/* Search */}
        <div className="relative flex-1 min-w-[180px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A99C8B] dark:text-[#7A6B5C]" />
          <input
            type="text"
            placeholder="Search by title or note…"
            value={localSearch}
            onChange={e => setLocalSearch(e.target.value)}
            className={`${inputClass} pl-9 pr-8 w-full`}
          />
          {localSearch && (
            <button onClick={() => setLocalSearch('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#A99C8B] dark:text-[#7A6B5C] hover:text-[#C1481D] dark:hover:text-[#E05A30] transition">
              <X size={13} />
            </button>
          )}
        </div>

        {/* Date preset */}
        <div className="relative">
          <select
            value={preset}
            onChange={e => handlePreset(e.target.value)}
            className={`${inputClass} pr-8 appearance-none cursor-pointer`}
          >
            {PRESETS.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
          </select>
          <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#A99C8B] dark:text-[#7A6B5C] pointer-events-none" />
        </div>

        {/* Clear */}
        {hasActiveFilters && (
          <button onClick={clearAll}
            className="flex items-center gap-1 text-xs text-[#C1481D] dark:text-[#E05A30] hover:text-[#A83818] dark:hover:text-[#F07050] transition px-2 py-2">
            <X size={12} /> Clear
          </button>
        )}
      </div>

      {/* Custom date range */}
      {preset === 'custom' && (
        <div className="flex flex-wrap gap-2 items-center">
          <input type="date" value={filters.startDate}
            onChange={e => handleCustomDate('startDate', e.target.value)}
            className={inputClass} />
          <span className="text-xs text-[#A99C8B] dark:text-[#7A6B5C]">to</span>
          <input type="date" value={filters.endDate}
            onChange={e => handleCustomDate('endDate', e.target.value)}
            className={inputClass} />
        </div>
      )}

      {/* Category chips */}
      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => handleCategory(cat)}
            className={`px-3 py-1 rounded-full text-xs font-medium border transition ${
              filters.category === cat
                ? 'bg-[#C08A28] dark:bg-[#D4A64A] text-white border-[#C08A28] dark:border-[#D4A64A]'
                : 'bg-white/60 dark:bg-[#2A1F18]/60 border-[#E8DFD1] dark:border-[#4A3D30] text-[#8A7B6C] dark:text-[#A89880] hover:border-[#C08A28] dark:hover:border-[#D4A64A] hover:text-[#C08A28] dark:hover:text-[#D4A64A]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
