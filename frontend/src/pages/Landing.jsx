import { Link } from 'react-router-dom';
import { TrendingDown, ShieldCheck, BarChart3, Repeat2, ArrowRight, Sparkles } from 'lucide-react';

const features = [
  {
    icon: TrendingDown,
    color: '#C08A28',
    bg: '#C08A281A',
    title: 'Track Every Rupee',
    desc: 'Log expenses by category with beautiful visuals and instant summaries.'
  },
  {
    icon: BarChart3,
    color: '#4C7A8C',
    bg: '#4C7A8C1A',
    title: 'Visual Analytics',
    desc: 'Pie charts, spending trends over 6 months, and month-over-month comparison.'
  },
  {
    icon: ShieldCheck,
    color: '#6B8F47',
    bg: '#6B8F471A',
    title: 'Budget Control',
    desc: 'Set a monthly budget and watch the progress ring fill as you spend.'
  },
  {
    icon: Repeat2,
    color: '#B5507A',
    bg: '#B5507A1A',
    title: 'Recurring Expenses',
    desc: 'Mark rent, subscriptions, or EMIs as recurring — auto-logged every month.'
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Nav */}
      <nav className="flex justify-between items-center px-6 py-4 max-w-5xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#C08A28] to-[#F4B4C4] flex items-center justify-center">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="font-display font-semibold text-[#2B2420] dark:text-[#F0E6DC]">Spendwise</span>
        </div>
        <div className="flex gap-3">
          <Link to="/login"
            className="text-sm font-medium text-[#8A7B6C] dark:text-[#A89880] hover:text-[#C08A28] dark:hover:text-[#D4A64A] transition px-3 py-1.5">
            Log in
          </Link>
          <Link to="/register"
            className="text-sm font-semibold bg-[#C08A28] dark:bg-[#D4A64A] text-white px-4 py-1.5 rounded-xl hover:bg-[#A8761F] dark:hover:bg-[#B88A30] transition">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-16 max-w-4xl mx-auto w-full fade-up">
        <div className="inline-flex items-center gap-2 bg-white/60 dark:bg-[#2A1F18]/70 backdrop-blur-sm border border-white/60 dark:border-[#4A3D30]/40 rounded-full px-4 py-1.5 text-xs font-medium text-[#C08A28] dark:text-[#D4A64A] mb-8 shadow-sm">
          <Sparkles size={12} />
          Your personal finance dashboard
        </div>

        <h1 className="font-display text-5xl md:text-6xl font-semibold text-[#2B2420] dark:text-[#F0E6DC] leading-tight mb-6">
          Know where your{' '}
          <span className="relative inline-block">
            <span className="relative z-10 text-[#C08A28] dark:text-[#D4A64A]">money goes</span>
            <span className="absolute inset-x-0 bottom-1 h-3 bg-[#F4B4C4]/50 dark:bg-[#F4B4C4]/20 -z-0 rounded" />
          </span>
        </h1>

        <p className="text-base md:text-lg text-[#8A7B6C] dark:text-[#A89880] max-w-xl mb-10 leading-relaxed">
          Spendwise helps you log expenses, set budgets, visualize trends, and stay on top of your finances — beautifully.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 items-center">
          <Link to="/register"
            className="flex items-center gap-2 bg-[#C08A28] dark:bg-[#D4A64A] text-white font-semibold px-7 py-3.5 rounded-2xl hover:bg-[#A8761F] dark:hover:bg-[#B88A30] transition shadow-lg shadow-[#C08A28]/30 text-sm">
            Get Started — it's free
            <ArrowRight size={16} />
          </Link>
          <Link to="/login"
            className="text-sm font-medium text-[#8A7B6C] dark:text-[#A89880] hover:text-[#2B2420] dark:hover:text-[#F0E6DC] transition px-4 py-3.5">
            Already have an account →
          </Link>
        </div>

        {/* Mock UI Preview */}
        <div className="mt-14 w-full max-w-2xl mx-auto bg-white/50 dark:bg-[#2A1F18]/60 backdrop-blur-xl border border-white/60 dark:border-[#4A3D30]/40 rounded-3xl p-5 shadow-2xl shadow-rose-100/30 dark:shadow-black/30">
          <div className="flex items-center gap-1.5 mb-4">
            <div className="w-3 h-3 rounded-full bg-[#F4B4C4]" />
            <div className="w-3 h-3 rounded-full bg-[#C08A28]" />
            <div className="w-3 h-3 rounded-full bg-[#A9CBEA]" />
          </div>
          <div className="grid grid-cols-3 gap-3 mb-3">
            {[{ label: 'Spent', val: '₹14,250', color: '#C08A28' }, { label: 'Budget', val: '₹20,000', color: '#4C7A8C' }, { label: 'Left', val: '₹5,750', color: '#6B8F47' }].map(s => (
              <div key={s.label} className="bg-white/70 dark:bg-[#3D2E20]/60 rounded-xl p-3 text-left">
                <p className="text-[10px] text-[#8A7B6C] dark:text-[#A89880] mb-1">{s.label}</p>
                <p className="font-mono font-semibold text-sm" style={{ color: s.color }}>{s.val}</p>
              </div>
            ))}
          </div>
          <div className="space-y-2">
            {[
              { cat: 'Food', icon: '🍽️', amt: '₹3,200', color: '#D97B29' },
              { cat: 'Transport', icon: '🚗', amt: '₹1,800', color: '#4C7A8C' },
              { cat: 'Shopping', icon: '🛍️', amt: '₹5,400', color: '#B5507A' },
            ].map(e => (
              <div key={e.cat} className="flex justify-between items-center bg-white/60 dark:bg-[#3D2E20]/50 rounded-xl px-3 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-base">{e.icon}</span>
                  <span className="text-xs font-medium text-[#2B2420] dark:text-[#F0E6DC]">{e.cat}</span>
                </div>
                <span className="font-mono text-xs font-semibold" style={{ color: e.color }}>{e.amt}</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Features */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl font-semibold text-center text-[#2B2420] dark:text-[#F0E6DC] mb-3">
            Everything you need
          </h2>
          <p className="text-center text-[#8A7B6C] dark:text-[#A89880] mb-10 text-sm">
            Simple, powerful, and delightful to use every day.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map(({ icon: Icon, color, bg, title, desc }) => (
              <div key={title}
                className="bg-white/60 dark:bg-[#2A1F18]/70 backdrop-blur-xl border border-white/60 dark:border-[#4A3D30]/40 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: bg }}>
                  <Icon size={20} color={color} />
                </div>
                <h3 className="font-semibold text-sm text-[#2B2420] dark:text-[#F0E6DC] mb-1.5">{title}</h3>
                <p className="text-xs text-[#8A7B6C] dark:text-[#A89880] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12 px-6">
        <div className="max-w-2xl mx-auto bg-gradient-to-r from-[#C08A28] to-[#B5507A] rounded-3xl p-8 text-center text-white shadow-xl shadow-[#C08A28]/30">
          <h2 className="font-display text-2xl font-semibold mb-3">Ready to take control?</h2>
          <p className="text-white/80 text-sm mb-6">Join and start tracking your expenses in seconds.</p>
          <Link to="/register"
            className="inline-flex items-center gap-2 bg-white text-[#C08A28] font-semibold px-7 py-3 rounded-2xl hover:bg-white/90 transition text-sm">
            Create free account <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <footer className="text-center py-6 text-xs text-[#A99C8B] dark:text-[#7A6B5C]">
        © {new Date().getFullYear()} Spendwise — Built with ❤️
      </footer>
    </div>
  );
}
