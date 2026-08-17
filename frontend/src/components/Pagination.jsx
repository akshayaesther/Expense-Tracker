import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ page, pages, onPage }) {
  if (pages <= 1) return null;

  const btnBase = "flex items-center gap-1 text-xs font-medium px-3 py-2 rounded-lg border transition";
  const active = `${btnBase} border-[#C08A28] dark:border-[#D4A64A] text-[#C08A28] dark:text-[#D4A64A] hover:bg-[#C08A28]/10 dark:hover:bg-[#D4A64A]/10`;
  const disabled = `${btnBase} border-[#E8DFD1] dark:border-[#4A3D30] text-[#C5B9AB] dark:text-[#5A4D40] cursor-not-allowed`;

  return (
    <div className="flex items-center justify-center gap-3 mt-5">
      <button
        onClick={() => onPage(p => Math.max(1, p - 1))}
        disabled={page <= 1}
        className={page <= 1 ? disabled : active}
      >
        <ChevronLeft size={14} /> Prev
      </button>

      <span className="text-xs text-[#8A7B6C] dark:text-[#A89880] font-medium">
        Page{' '}
        <span className="text-[#2B2420] dark:text-[#F0E6DC] font-semibold">{page}</span>
        {' '}of{' '}
        <span className="text-[#2B2420] dark:text-[#F0E6DC] font-semibold">{pages}</span>
      </span>

      <button
        onClick={() => onPage(p => Math.min(pages, p + 1))}
        disabled={page >= pages}
        className={page >= pages ? disabled : active}
      >
        Next <ChevronRight size={14} />
      </button>
    </div>
  );
}
