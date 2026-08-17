export default function BudgetRing({ total, budget }) {
  const size = 160;
  const stroke = 13;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  const percentage = budget > 0 ? Math.min((total / budget) * 100, 100) : 0;
  const offset = circumference - (percentage / 100) * circumference;
  const overBudget = budget > 0 && total > budget;
  const ringColor = overBudget ? '#C1481D' : '#C08A28';

  return (
    <div className="relative flex items-center justify-center flex-shrink-0"
      style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Track */}
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          stroke="var(--ring-track, #EFE6D8)" strokeWidth={stroke} fill="none"
          className="[--ring-track:#EFE6D8] dark:[--ring-track:#3D2E1A]"
        />
        {/* Progress */}
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          stroke={ringColor} strokeWidth={stroke} fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.7s cubic-bezier(0.4,0,0.2,1)' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-[10px] text-[#8A7B6C] dark:text-[#A89880] font-medium tracking-widest uppercase">Spent</span>
        <span className="font-mono text-xl font-semibold text-[#2B2420] dark:text-[#F0E6DC]">
          ₹{total.toLocaleString('en-IN')}
        </span>
        <span className="text-[10px] text-[#8A7B6C] dark:text-[#A89880] mt-0.5 text-center">
          {budget > 0 ? `${Math.round(percentage)}% of ₹${budget.toLocaleString('en-IN')}` : 'No budget set'}
        </span>
      </div>
    </div>
  );
}