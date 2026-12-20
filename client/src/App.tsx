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
const HomePage: React.FC = () => (
  <main className="max-w-7xl mx-auto px-4 py-16 text-center">
    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4a14ff]/20 border border-[#006bff]/40 text-[#27e6ff] text-xs font-semibold">
      <ShieldCheck className="w-4 h-4" /> AI-Powered Sports Ecosystem
    </span>
    <h1 className="mt-6 text-4xl md:text-6xl font-black tracking-tight bg-gradient-to-r from-[#006bff] via-[#0ff3df] to-[#27e6ff] bg-clip-text text-transparent">
      DISCOVER. COMPETE. LEARN. ACHIEVE.
    </h1>
    <p className="mt-4 max-w-2xl mx-auto text-slate-300 text-base md:text-lg">
      One unified platform connecting student athletes, verified coaches, tournament organisers, and official Indian government sports schemes.
    </p>
    <div className="mt-8 flex flex-wrap justify-center gap-4">
      <Link to="/sports" className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#4a14ff] to-[#27e6ff] font-bold">
        Explore Sports
      </Link>
      <Link to="/schemes" className="px-6 py-3 rounded-xl bg-white/10 border border-white/15 font-semibold hover:border-[#27e6ff]">
        Government Schemes
      </Link>
      <Link to="/practice" className="px-6 py-3 rounded-xl bg-white/10 border border-white/15 font-semibold hover:border-[#27e6ff]">
        Indoor AI Practice
      </Link>
    </div>

    <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
      {[
        { icon: Compass, title: 'Sports Discovery', desc: 'Outdoor, Indoor & E-Sports catalogue with rules and tutorials.' },
        { icon: Trophy, title: 'Verified Leaderboards', desc: 'Rankings built strictly from official tournament results.' },
        { icon: Award, title: 'Govt Schemes', desc: 'MYAS, SAI, Khelo India & Tamil Nadu SDAT scholarships.' },
        { icon: Gamepad2, title: 'Playable Practice', desc: 'Built-in Chess AI & Carrom practice right inside ATHLEVA.' },
      ].map(({ icon: Icon, title, desc }) => (
        <div key={title} className="p-6 rounded-2xl bg-white/[0.04] border border-white/10">
          <Icon className="w-8 h-8 text-[#27e6ff] mb-3" />
          <h3 className="font-bold text-lg">{title}</h3>
          <p className="text-sm text-slate-400 mt-1">{desc}</p>
        </div>
      ))}
    </div>
  </main>
);

const SportsPage: React.FC = () => {
  const [sports, setSports] = useState<any[]>([]);
  useEffect(() => {
    api.get('/sports').then((r) => setSports(r.data.sports || [])).catch(() => {});
  }, []);
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-black text-[#27e6ff] mb-6">Sports Catalogue</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {sports.map((s) => (
          <div key={s._id} className="rounded-2xl overflow-hidden bg-white/[0.04] border border-white/10">
            <img src={s.imageUrl} alt={s.name} className="h-44 w-full object-cover" />
            <div className="p-5">
              <h3 className="text-xl font-bold">{s.name}</h3>
              <p className="text-sm text-slate-400 mt-1">{s.description}</p>
              <div className="mt-3 text-xs text-[#006bff] uppercase font-semibold">{s.categories?.join(' • ')}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const EventsPage: React.FC = () => {
  const [events, setEvents] = useState<any[]>([]);
  useEffect(() => {
    api.get('/events').then((r) => setEvents(r.data.events || [])).catch(() => {});
  }, []);
  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-black text-[#27e6ff] mb-6">Upcoming Competitions</h2>
      <div className="space-y-4">
        {events.map((e) => (
          <div key={e._id} className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col md:flex-row justify-between gap-4">
            <div>
              <span className="text-xs uppercase px-2.5 py-1 rounded-full bg-[#4a14ff]/30 text-[#27e6ff] font-semibold">{e.level}</span>
              <h3 className="text-xl font-bold mt-2">{e.title}</h3>
              <p className="text-sm text-slate-400 mt-1">{e.venueName}, {e.district}</p>
            </div>
            <div className="text-sm text-right">
              <div className="text-emerald-300 font-semibold">{new Date(e.eventDate).toLocaleDateString()}</div>
              <div className="text-xs text-slate-400 mt-1">{e.registeredCount} / {e.maxParticipants} registered</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const LeaderboardsPage: React.FC = () => {
  const [sport, setSport] = useState('cricket');
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => {
    api.get(`/leaderboards/${sport}`).then((r) => setRows(r.data.leaderboard || [])).catch(() => {});
  }, [sport]);
  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-black text-[#27e6ff] mb-4">Verified Leaderboards</h2>
      <div className="flex gap-2 mb-6">
        {['cricket', 'chess', 'football', 'badminton'].map((s) => (
          <button
            key={s}
            onClick={() => setSport(s)}
            className={`px-4 py-1.5 rounded-full text-xs uppercase font-bold ${sport === s ? 'bg-[#27e6ff] text-slate-950' : 'bg-white/10 text-slate-300'}`}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="rounded-2xl border border-white/10 overflow-hidden bg-white/[0.03]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 text-slate-400 text-xs uppercase">
            <tr>
              <th className="p-4">Rank</th>
              <th className="p-4">Athlete</th>
              <th className="p-4">Institution</th>
              <th className="p-4">Points</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r._id} className="border-b border-white/5">
                <td className="p-4 font-black text-[#27e6ff]">#{r.rank}</td>
                <td className="p-4 font-semibold">{r.studentName}</td>
                <td className="p-4 text-slate-300">{r.institution}</td>
                <td className="p-4 font-bold text-emerald-300">{r.verifiedPoints}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

const SchemesPage: React.FC = () => {
  const [schemes, setSchemes] = useState<any[]>([]);
  useEffect(() => {
    api.get('/schemes').then((r) => setSchemes(r.data.schemes || [])).catch(() => {});
  }, []);
  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-black text-[#27e6ff] mb-6">Government Sports Schemes</h2>
      <div className="space-y-4">
        {schemes.map((s) => (
          <div key={s._id} className="p-6 rounded-2xl bg-white/[0.04] border border-white/10">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="text-xl font-bold">{s.name}</h3>
              <span className="text-xs px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 uppercase font-semibold">{s.availabilityStatus}</span>
            </div>
            <p className="text-xs text-[#006bff] mt-1">{s.department}</p>
            <p className="text-sm text-slate-300 mt-3">{s.benefits}</p>
            <a href={s.officialRegistrationUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 mt-4 text-xs font-bold text-[#27e6ff] hover:underline">
              REGISTER ON OFFICIAL GOVERNMENT WEBSITE <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

const ResumePage: React.FC<{ user?: any }> = ({ user }) => {
  const [name, setName] = useState(user?.fullName || 'Rohith Elango');
  const [college, setCollege] = useState('KIT - Kalaignar Karunanidhi Institute of Technology');
  const [sport, setSport] = useState('Cricket & Chess');

  const downloadPdf = () => {
    const doc = new jsPDF();
    doc.setFillColor(3, 4, 26);
    doc.rect(0, 0, 210, 36, 'F');
    doc.setTextColor(39, 230, 255);
    doc.setFontSize(22);
    doc.text(name.toUpperCase(), 16, 18);
    doc.setTextColor(200, 210, 255);
    doc.setFontSize(10);
    doc.text('ATHLEVA Verified Sports Achievement Resume', 16, 28);
    doc.setTextColor(20, 20, 40);
    doc.setFontSize(12);
    doc.text(`Institution: ${college}`, 16, 52);
    doc.text(`Sports Specialization: ${sport}`, 16, 62);
    doc.save(`${name.replace(/\s+/g, '_')}_ATHLEVA_Resume.pdf`);
  };

  return (
    <section className="max-w-xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-black text-[#27e6ff] mb-6">One-Click Sports Resume Builder</h2>
      <div className="space-y-4 bg-white/[0.04] border border-white/10 p-6 rounded-2xl">
        <input value={name} onChange={(e) => setName(e.target.value)} className="w-full p-3 rounded-xl bg-white/5 border border-white/10" />
        <input value={college} onChange={(e) => setCollege(e.target.value)} className="w-full p-3 rounded-xl bg-white/5 border border-white/10" />
        <input value={sport} onChange={(e) => setSport(e.target.value)} className="w-full p-3 rounded-xl bg-white/5 border border-white/10" />
        <button onClick={downloadPdf} className="w-full py-3 rounded-xl bg-gradient-to-r from-[#4a14ff] to-[#27e6ff] font-bold flex items-center justify-center gap-2">
          <FileDown className="w-4 h-4" /> Download Sports Resume PDF
        </button>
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
