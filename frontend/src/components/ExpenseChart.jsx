import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = {
  Food: '#D97B29', Transport: '#4C7A8C', Shopping: '#B5507A',
  Bills: '#6B5B95', Entertainment: '#C9A227', Health: '#7C9473', Other: '#A38F7D'
};

function CustomTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/95 dark:bg-[#2A1F18]/95 border border-[#E8DFD1] dark:border-[#4A3D30] rounded-xl px-3 py-2 shadow-lg text-xs">
        <p className="font-semibold text-[#2B2420] dark:text-[#F0E6DC]">{payload[0].name}</p>
        <p className="font-mono text-[#C08A28] dark:text-[#D4A64A] font-semibold mt-0.5">
          ₹{Number(payload[0].value).toLocaleString('en-IN')}
        </p>
      </div>
    );
  }
  return null;
}

export default function ExpenseChart({ byCategory, loading }) {
  if (loading) {
    return (
      <div className="bg-white/60 dark:bg-[#2A1F18]/80 backdrop-blur-xl border border-white/60 dark:border-[#4A3D30]/40 rounded-2xl p-5 shadow-lg shadow-blue-100/40 dark:shadow-black/20">
        <div className="skeleton h-4 w-28 mb-4 rounded" />
        <div className="skeleton h-44 w-44 rounded-full mx-auto" />
        <div className="flex gap-3 mt-4 justify-center flex-wrap">
          {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-3 w-16 rounded" />)}
        </div>
      </div>
    );
  }

  const data = Object.entries(byCategory || {}).map(([name, value]) => ({ name, value }));

  if (data.length === 0) {
    return (
      <div className="bg-white/60 dark:bg-[#2A1F18]/80 backdrop-blur-xl border border-white/60 dark:border-[#4A3D30]/40 rounded-2xl p-5 shadow-sm text-center py-10 text-[#8A7B6C] dark:text-[#A89880] text-sm">
        <div className="text-3xl mb-2">🥧</div>
        Category breakdown will appear once you add expenses.
      </div>
    );
  }

  return (
    // Bug fix: removed incorrect DOM nesting where chart content was children of the gradient <div>
    <div className="bg-white/60 dark:bg-[#2A1F18]/80 backdrop-blur-xl border border-white/60 dark:border-[#4A3D30]/40 rounded-2xl p-5 shadow-lg shadow-blue-100/40 dark:shadow-black/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#C08A28] to-[#A9CBEA]" />

      <h3 className="font-display font-semibold text-base mb-2 text-[#2B2420] dark:text-[#F0E6DC]">By category</h3>

      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name"
            cx="50%" cy="50%" innerRadius={52} outerRadius={80} paddingAngle={3}>
            {data.map((entry, i) => (
              <Cell key={i} fill={COLORS[entry.name] || '#A38F7D'} stroke="none" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      <div className="flex flex-wrap gap-x-4 gap-y-2 mt-2 justify-center">
        {data.map((d, i) => (
          <div key={i} className="flex items-center gap-1.5 text-xs text-[#8A7B6C] dark:text-[#A89880]">
            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[d.name] || '#A38F7D' }} />
            {d.name}
          </div>
        ))}
      </div>
    </div>
  );
}