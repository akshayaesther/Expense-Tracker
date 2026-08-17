import { useState, useEffect, useCallback } from 'react';
import { LogOut, Pencil, Download, Sun, Moon } from 'lucide-react';
import { toast } from 'react-hot-toast';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';
import ExpenseChart from '../components/ExpenseChart';
import BudgetRing from '../components/BudgetRing';
import SearchFilters from '../components/SearchFilters';
import Pagination from '../components/Pagination';
import SpendingTrend from '../components/SpendingTrend';
import MonthComparison from '../components/MonthComparison';

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState({ total: 0, byCategory: {} });
  const [trend, setTrend] = useState([]);
  const [comparison, setComparison] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editingBudget, setEditingBudget] = useState(false);
  const [budgetInput, setBudgetInput] = useState('');
  const [savingBudget, setSavingBudget] = useState(false);
  const [filters, setFilters] = useState({ search: '', category: 'All', startDate: '', endDate: '' });
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ pages: 1 });
  const { user, logout, updateUser } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 10 };
      if (filters.search)               params.search    = filters.search;
      if (filters.category !== 'All')   params.category  = filters.category;
      if (filters.startDate)            params.startDate = filters.startDate;
      if (filters.endDate)              params.endDate   = filters.endDate;

      const [expRes, sumRes, trendRes, compRes] = await Promise.all([
        api.get('/expenses', { params }),
        api.get('/expenses/summary'),
        api.get('/expenses/analytics/trend'),
        api.get('/expenses/analytics/comparison'),
      ]);

      setExpenses(expRes.data.expenses);
      setPagination({ pages: expRes.data.pages, total: expRes.data.total });
      setSummary(sumRes.data);
      setTrend(trendRes.data);
      setComparison(compRes.data);
    } catch {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const budget = user?.monthlyBudget || 0;
  const remaining = budget - summary.total;

  const saveBudget = async () => {
    if (!budgetInput && budgetInput !== 0) { toast.error('Enter a budget amount'); return; }
    setSavingBudget(true);
    try {
      const { data } = await api.put('/auth/budget', { monthlyBudget: Number(budgetInput) });
      updateUser({ monthlyBudget: data.monthlyBudget });
      setEditingBudget(false);
      toast.success('Budget updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update budget');
    } finally {
      setSavingBudget(false);
    }
  };

  const handleExport = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${import.meta.env.VITE_API_URL}/expenses/export`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!response.ok) {
        const err = await response.json();
        toast.error(err.message || 'Export failed');
        return;
      }
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `expenses-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      toast.success('Expenses exported!');
    } catch {
      toast.error('Export failed');
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const sectionCard = "bg-white/60 dark:bg-[#2A1F18]/80 backdrop-blur-xl border border-white/60 dark:border-[#4A3D30]/40 rounded-2xl shadow-lg shadow-rose-100/30 dark:shadow-black/20 relative overflow-hidden";

  return (
    <div className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 py-5 md:px-6 md:py-6">

        {/* ── Header ─────────────────────────────────────────── */}
        <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
          <div>
            <p className="text-xs text-[#8A7B6C] dark:text-[#A89880]">Welcome back</p>
            <h1 className="font-display text-2xl font-semibold text-[#2B2420] dark:text-[#F0E6DC]">
              Hi, {user?.name} 👋
            </h1>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button onClick={handleExport}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-[#E8DFD1] dark:border-[#4A3D30] text-[#8A7B6C] dark:text-[#A89880] hover:text-[#C08A28] dark:hover:text-[#D4A64A] hover:border-[#C08A28] dark:hover:border-[#D4A64A] transition">
              <Download size={13} /> Export CSV
            </button>
            <button onClick={toggleTheme}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#E8DFD1] dark:border-[#4A3D30] text-[#8A7B6C] dark:text-[#A89880] hover:text-[#C08A28] dark:hover:text-[#D4A64A] hover:border-[#C08A28] dark:hover:border-[#D4A64A] transition"
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button onClick={logout}
              className="flex items-center gap-1.5 text-sm text-[#8A7B6C] dark:text-[#A89880] hover:text-[#C1481D] dark:hover:text-[#E05A30] transition">
              <LogOut size={15} /> Logout
            </button>
          </div>
        </div>

        {/* ── Budget Card ─────────────────────────────────────── */}
        <div className={`${sectionCard} p-5 md:p-6 mb-5 flex items-center justify-between flex-wrap gap-5`}>
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#F4B4C4] via-[#C08A28] to-[#A9CBEA]" />

          <BudgetRing total={summary.total} budget={budget} />

          <div className="flex-1 min-w-[180px] space-y-4">
            {/* Budget edit */}
            <div>
              <p className="text-xs text-[#8A7B6C] dark:text-[#A89880] mb-1.5">Monthly budget</p>
              {editingBudget ? (
                <div className="flex items-center gap-2 flex-wrap">
                  <input
                    type="number" autoFocus min="0" value={budgetInput}
                    onChange={e => setBudgetInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') saveBudget(); if (e.key === 'Escape') setEditingBudget(false); }}
                    className="bg-white/80 dark:bg-[#3D2E20]/80 border border-[#E8DFD1] dark:border-[#4A3D30] rounded-lg px-3 py-1.5 w-32 font-mono text-sm text-[#2B2420] dark:text-[#F0E6DC] focus:outline-none focus:ring-2 focus:ring-[#C08A28]/40"
                  />
                  <button onClick={saveBudget} disabled={savingBudget}
                    className="text-xs bg-[#C08A28] dark:bg-[#D4A64A] text-white font-semibold px-3 py-1.5 rounded-lg disabled:opacity-60 flex items-center gap-1">
                    {savingBudget && <span className="w-3 h-3 border border-white/30 border-t-white rounded-full animate-spin" />}
                    Save
                  </button>
                  <button onClick={() => setEditingBudget(false)}
                    className="text-xs text-[#8A7B6C] dark:text-[#A89880] hover:text-[#C1481D] dark:hover:text-[#E05A30] transition">
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="font-mono text-lg font-semibold text-[#2B2420] dark:text-[#F0E6DC]">
                    ₹{budget.toLocaleString('en-IN')}
                  </span>
                  <button
                    onClick={() => { setBudgetInput(budget); setEditingBudget(true); }}
                    className="text-[#A99C8B] dark:text-[#7A6B5C] hover:text-[#C08A28] dark:hover:text-[#D4A64A] transition">
                    <Pencil size={13} />
                  </button>
                </div>
              )}
            </div>

            {/* Remaining */}
            <div>
              <p className="text-xs text-[#8A7B6C] dark:text-[#A89880] mb-1">Remaining</p>
              <span className={`font-mono text-lg font-semibold ${
                remaining < 0 ? 'text-[#C1481D] dark:text-[#E05A30]' : 'text-[#6B8F47] dark:text-[#7CAF54]'
              }`}>
                ₹{Math.abs(remaining).toLocaleString('en-IN')}
                <span className="text-sm font-normal ml-1">{remaining < 0 ? 'over budget' : 'left'}</span>
              </span>
            </div>
          </div>

          {/* Month comparison (shows on the right of the budget card) */}
          {comparison && (
            <div className="hidden sm:block border-l border-[#E8DFD1] dark:border-[#4A3D30] pl-5">
              <MonthComparison data={comparison} />
            </div>
          )}
        </div>

        {/* Month comparison on mobile (below budget card) */}
        {comparison && (
          <div className={`${sectionCard} p-4 mb-5 sm:hidden`}>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#F4B4C4] to-[#A9CBEA]" />
            <MonthComparison data={comparison} />
          </div>
        )}

        {/* ── Form + Chart ────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
          <ExpenseForm onAdded={fetchData} />
          <ExpenseChart byCategory={summary.byCategory} loading={loading} />
        </div>

        {/* ── Spending Trend ──────────────────────────────────── */}
        <SpendingTrend data={trend} loading={loading} />

        {/* ── Expense List ────────────────────────────────────── */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold text-lg text-[#2B2420] dark:text-[#F0E6DC]">
            Expenses
            {!loading && pagination.total > 0 && (
              <span className="ml-2 text-xs text-[#8A7B6C] dark:text-[#A89880] font-sans font-normal">
                ({pagination.total} total)
              </span>
            )}
          </h2>
        </div>

        <SearchFilters filters={filters} onChange={handleFilterChange} />
        <ExpenseList expenses={expenses} onChanged={fetchData} loading={loading} />
        <Pagination page={page} pages={pagination.pages} onPage={setPage} />
      </div>
    </div>
  );
}