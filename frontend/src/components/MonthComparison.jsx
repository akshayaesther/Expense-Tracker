import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function MonthComparison({ data }) {
  if (!data) return null;

  const { thisMonth, lastMonth, change } = data;

  const isUp = change !== null && change > 0;
  const isDown = change !== null && change < 0;
  const isFlat = change !== null && change === 0;
  const noData = change === null;

  const TrendIcon = isUp ? TrendingUp : isDown ? TrendingDown : Minus;
  const trendColor = isUp
    ? 'text-[#C1481D] dark:text-[#E05A30]'
    : isDown
    ? 'text-[#6B8F47] dark:text-[#7CAF54]'
    : 'text-[#8A7B6C] dark:text-[#A89880]';

  return (
    <div className="min-w-[160px] flex-1 max-w-[200px]">
      <p className="text-xs text-[#8A7B6C] dark:text-[#A89880] mb-2">vs last month</p>
      <div className="space-y-2">
        <div>
          <p className="text-[10px] text-[#A99C8B] dark:text-[#7A6B5C] uppercase tracking-wide">This month</p>
          <p className="font-mono font-semibold text-base text-[#2B2420] dark:text-[#F0E6DC]">
            ₹{thisMonth.toLocaleString('en-IN')}
          </p>
        </div>
        <div>
          <p className="text-[10px] text-[#A99C8B] dark:text-[#7A6B5C] uppercase tracking-wide">Last month</p>
          <p className="font-mono text-sm text-[#8A7B6C] dark:text-[#A89880]">
            ₹{lastMonth.toLocaleString('en-IN')}
          </p>
        </div>
        {!noData && (
          <div className={`flex items-center gap-1 text-xs font-semibold ${trendColor}`}>
            <TrendIcon size={13} />
            <span>{isFlat ? 'Same as last month' : `${Math.abs(change)}% ${isUp ? 'more' : 'less'}`}</span>
          </div>
        )}
      </div>
    </div>
  );
}
