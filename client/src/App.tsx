import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { Trophy, Compass, Award, Gamepad2, FileDown, ShieldCheck, ExternalLink, LogIn, LogOut, User } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { api } from './services/api';
import { ChessPractice } from './components/games/ChessPractice';
const Navbar: React.FC<{ user: any; onLogout: () => void }> = ({ user, onLogout }) => (
  <header className="sticky top-0 z-40 bg-[#03041a]/85 backdrop-blur-md border-b border-white/10">
    <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
      <Link to="/" className="font-black text-xl tracking-widest bg-gradient-to-r from-[#006bff] to-[#27e6ff] bg-clip-text text-transparent">
        ATHLEVA
      </Link>
      <nav className="flex items-center gap-5 text-sm font-medium text-slate-300">
        <Link to="/sports" className="hover:text-[#27e6ff]">Sports</Link>
        <Link to="/events" className="hover:text-[#27e6ff]">Events</Link>
        <Link to="/leaderboards" className="hover:text-[#27e6ff]">Leaderboards</Link>
        <Link to="/schemes" className="hover:text-[#27e6ff]">Govt Schemes</Link>
        <Link to="/practice" className="hover:text-[#27e6ff]">Practice</Link>
        <Link to="/resume" className="hover:text-[#27e6ff]">Resume</Link>
        {user ? (
          <div className="flex items-center gap-3 pl-2 border-l border-white/15">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#27e6ff]">
              <User className="w-3.5 h-3.5" /> {user.fullName}
            </span>
            <button
              onClick={onLogout}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 text-xs font-semibold"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-[#4a14ff] to-[#27e6ff] text-white font-bold text-xs"
          >
            <LogIn className="w-3.5 h-3.5" /> Login
          </Link>
        )}
      </nav>
    </div>
  </header>
);

const AuthPage: React.FC<{ onAuthSuccess: (user: any) => void }> = ({ onAuthSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const endpoint = isRegister ? '/auth/register' : '/auth/login';
      const payload = isRegister
        ? { fullName, email, mobile, password, role }
        : { email, password };
      const { data } = await api.post(endpoint, payload);
      localStorage.setItem('athleva_token', data.token);
      localStorage.setItem('athleva_user', JSON.stringify(data.user));
      onAuthSuccess(data.user);
      navigate('/');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Authentication failed. Please check your details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-md mx-auto px-4 py-14">
      <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-6 space-y-5">
        <div className="text-center">
          <h2 className="text-2xl font-black text-[#27e6ff]">
            {isRegister ? 'Create ATHLEVA Account' : 'Welcome Back'}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {isRegister ? 'Register as a Student Athlete, Coach, or Organiser' : 'Sign in to access your athlete profile'}
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-xs text-rose-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
          {isRegister && (
            <>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Full Name</label>
                <input
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-[#27e6ff]"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Mobile Number</label>
                <input
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-[#27e6ff]"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-[#0b0d2a] border border-white/10 focus:outline-none focus:border-[#27e6ff]"
                >
                  <option value="student">Student Athlete</option>
                  <option value="coach">Verified Coach</option>
                  <option value="organiser">Tournament Organiser</option>
                </select>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs text-slate-400 mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-[#27e6ff]"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-[#27e6ff]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#4a14ff] to-[#27e6ff] font-bold text-white disabled:opacity-50"
          >
            {loading ? 'Please wait...' : isRegister ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        <div className="text-center text-xs text-slate-400 pt-2 border-t border-white/10">
          {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            type="button"
            onClick={() => { setIsRegister(!isRegister); setError(''); }}
            className="text-[#27e6ff] font-semibold hover:underline"
          >
            {isRegister ? 'Sign In' : 'Register Now'}
          </button>
        </div>
      </div>
    </section>
  );
};
  export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('athleva_user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogout = () => {
    localStorage.removeItem('athleva_token');
    localStorage.removeItem('athleva_user');
    setUser(null);
  };

  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<AuthPage onAuthSuccess={setUser} />} />
        <Route path="/sports" element={<SportsPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/leaderboards" element={<LeaderboardsPage />} />
        <Route path="/schemes" element={<SchemesPage />} />
        <Route path="/practice" element={<section className="py-12 px-4"><ChessPractice /></section>} />
        <Route path="/resume" element={<ResumePage />} />
      </Routes>
    </BrowserRouter>
  );
}
