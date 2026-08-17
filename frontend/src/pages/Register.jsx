import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { UserPlus, Eye, EyeOff, Sparkles } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) { toast.error('Name is required'); return; }
    if (!form.email) { toast.error('Email is required'); return; }
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }

    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', form);
      login(data);
      toast.success(`Welcome, ${data.name}! 🎉`);
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full bg-white/70 dark:bg-[#2A1F18]/70 border border-[#E8DFD1] dark:border-[#4A3D30] rounded-xl px-4 py-3 text-sm text-[#2B2420] dark:text-[#F0E6DC] placeholder-[#A99C8B] dark:placeholder-[#7A6B5C] focus:outline-none focus:ring-2 focus:ring-[#C08A28]/40 focus:border-[#C08A28] dark:focus:border-[#D4A64A] transition";

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md fade-up">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#C08A28] to-[#F4B4C4] flex items-center justify-center shadow-lg">
            <Sparkles size={18} className="text-white" />
          </div>
          <span className="font-display font-semibold text-xl text-[#2B2420] dark:text-[#F0E6DC]">Spendwise</span>
        </div>

        <div className="bg-white/60 dark:bg-[#2A1F18]/80 backdrop-blur-xl border border-white/60 dark:border-[#4A3D30]/40 rounded-3xl p-8 shadow-xl shadow-rose-100/30 dark:shadow-black/30 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#A9CBEA] via-[#C08A28] to-[#F4B4C4]" />

          <h1 className="font-display text-2xl font-semibold text-[#2B2420] dark:text-[#F0E6DC] mb-1">Create account</h1>
          <p className="text-sm text-[#8A7B6C] dark:text-[#A89880] mb-6">Start tracking your expenses today</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#8A7B6C] dark:text-[#A89880] mb-1.5">Full name</label>
              <input
                name="name" type="text" placeholder="Esther Selvamary"
                value={form.name} onChange={handleChange}
                className={inputClass} required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#8A7B6C] dark:text-[#A89880] mb-1.5">Email</label>
              <input
                name="email" type="email" placeholder="you@example.com"
                value={form.email} onChange={handleChange}
                className={inputClass} required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#8A7B6C] dark:text-[#A89880] mb-1.5">
                Password <span className="text-[#A99C8B] dark:text-[#7A6B5C] font-normal">(min. 6 chars)</span>
              </label>
              <div className="relative">
                <input
                  name="password" type={showPw ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password} onChange={handleChange}
                  className={`${inputClass} pr-11`} required
                />
                <button type="button" onClick={() => setShowPw(s => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A99C8B] dark:text-[#7A6B5C] hover:text-[#C08A28] dark:hover:text-[#D4A64A] transition">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#C08A28] dark:bg-[#D4A64A] hover:bg-[#A8761F] dark:hover:bg-[#B88A30] text-white font-semibold text-sm py-3 rounded-xl transition disabled:opacity-60 disabled:cursor-not-allowed mt-2 shadow-lg shadow-[#C08A28]/25">
              {loading
                ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <UserPlus size={16} />}
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-[#8A7B6C] dark:text-[#A89880]">
            Already have an account?{' '}
            <Link to="/login" className="text-[#C08A28] dark:text-[#D4A64A] font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>

        <p className="text-center mt-4 text-xs text-[#A99C8B] dark:text-[#7A6B5C]">
          <Link to="/" className="hover:text-[#C08A28] dark:hover:text-[#D4A64A] transition">← Back to home</Link>
        </p>
      </div>
    </div>
  );
}