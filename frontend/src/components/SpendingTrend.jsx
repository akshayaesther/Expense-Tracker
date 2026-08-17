import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/95 dark:bg-[#2A1F18]/95 border border-[#E8DFD1] dark:border-[#4A3D30] rounded-xl px-4 py-3 shadow-lg text-xs">
        <p className="font-semibold text-[#2B2420] dark:text-[#F0E6DC] mb-1">{label}</p>
        <p className="font-mono text-[#C08A28] dark:text-[#D4A64A] font-semibold">
          ₹{payload[0].value.toLocaleString('en-IN')}
        </p>
      </div>
    );
  }
  return null;
}

export default function SpendingTrend({ data, loading }) {
  if (loading) {
    return (
      <div className="bg-white/60 dark:bg-[#2A1F18]/80 backdrop-blur-xl border border-white/60 dark:border-[#4A3D30]/40 rounded-2xl p-5 shadow-lg shadow-blue-100/30 dark:shadow-black/20 mb-6">
        <div className="skeleton h-4 w-40 mb-4 rounded" />
        <div className="skeleton h-44 w-full rounded-xl" />
      </div>
    );
  }

  const isEmpty = !data || data.every(d => d.total === 0);

  return (
    <div className="bg-white/60 dark:bg-[#2A1F18]/80 backdrop-blur-xl border border-white/60 dark:border-[#4A3D30]/40 rounded-2xl p-5 shadow-lg shadow-blue-100/30 dark:shadow-black/20 mb-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#A9CBEA] via-[#C08A28] to-[#F4B4C4]" />
      <h3 className="font-display font-semibold text-base text-[#2B2420] dark:text-[#F0E6DC] mb-4">
        Spending trend <span className="text-xs text-[#8A7B6C] dark:text-[#A89880] font-sans font-normal ml-1">— last 6 months</span>
      </h3>

      {isEmpty ? (
        <div className="h-44 flex items-center justify-center text-sm text-[#8A7B6C] dark:text-[#A89880]">
          No data yet — add some expenses to see your trend.
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={176}>
          <LineChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E8DFD1" strokeOpacity={0.7} />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: '#8A7B6C', fontFamily: 'Inter, sans-serif' }}
              axisLine={{ stroke: '#E8DFD1' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#8A7B6C', fontFamily: 'IBM Plex Mono, monospace' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={v => `₹${v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v}`}
              width={48}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone" dataKey="total"
              stroke="#C08A28" strokeWidth={2.5}
              dot={{ r: 4, fill: '#C08A28', strokeWidth: 0 }}
              activeDot={{ r: 6, fill: '#C08A28', stroke: '#fff', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
