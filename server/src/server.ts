import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { connectDB } from './config/db';
import { User } from './models/User';
import { StudentProfile, CoachProfile, OrganiserProfile } from './models/Profiles';
import { Sport, Event, Leaderboard, GovernmentScheme, College } from './models/Ecosystem';
import { requireAuth, enforceCoachSportScope, AuthRequest } from './middleware/auth';

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || '*', credentials: true }));
app.use(express.json({ limit: '2mb' }));

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 40 });

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', platform: 'ATHLEVA', tagline: 'Discover. Compete. Learn. Achieve.' });
});

// AUTH
app.post('/api/auth/register', authLimiter, async (req, res) => {
  try {
    const { fullName, email, mobile, password, role = 'student', sportCategory, organisationName } = req.body;
    const exists = await User.findOne({ $or: [{ email: String(email).toLowerCase() }, { mobile }] });
    if (exists) return res.status(409).json({ message: 'Email or mobile already registered.' });

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({
      fullName,
      email: String(email).toLowerCase(),
      mobile,
      passwordHash,
      role,
      isEmailVerified: process.env.NODE_ENV !== 'production',
      isMobileVerified: process.env.NODE_ENV !== 'production',
    });

    if (role === 'student') {
      await StudentProfile.create({ userId: user._id, ...req.body });
    } else if (role === 'coach') {
      await CoachProfile.create({
        userId: user._id,
        sportCategory: (sportCategory || 'cricket').toLowerCase(),
        specialization: `${sportCategory || 'Cricket'} Coach`,
      });
    } else if (role === 'organiser') {
      await OrganiserProfile.create({
        userId: user._id,
        organisationName: organisationName || 'Sports Association',
      });
    }

    const token = jwt.sign(
      { id: String(user._id), role: user.role, email: user.email },
      process.env.JWT_ACCESS_SECRET || 'dev_secret',
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role },
    });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

app.post('/api/auth/login', authLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: String(email).toLowerCase() }).select('+passwordHash');
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }
    const token = jwt.sign(
      { id: String(user._id), role: user.role, email: user.email },
      process.env.JWT_ACCESS_SECRET || 'dev_secret',
      { expiresIn: '7d' }
    );
    res.json({
      token,
      user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role },
    });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

// SPORTS
app.get('/api/sports', async (req, res) => {
  const { category, search } = req.query;
  const filter: Record<string, unknown> = {};
  if (category && category !== 'all') filter.categories = String(category);
  if (search) filter.name = { $regex: String(search), $options: 'i' };
  const sports = await Sport.find(filter).sort({ name: 1 }).lean();
  res.json({ sports });
});

// EVENTS
app.get('/api/events', async (_req, res) => {
  const events = await Event.find({ status: 'published' }).sort({ eventDate: 1 }).lean();
  res.json({ events });
});

app.post('/api/events', requireAuth, async (req: AuthRequest, res) => {
  if (!['organiser', 'admin'].includes(req.user!.role)) {
    return res.status(403).json({ message: 'Only organisers or admins can publish events.' });
  }
  const event = await Event.create({ ...req.body, organiserId: req.user!.id });
  res.status(201).json({ event });
});

// LEADERBOARDS
app.get('/api/leaderboards/:sport', enforceCoachSportScope, async (req, res) => {
  const sport = String(req.params.sport).toLowerCase();
  const entries = await Leaderboard.find({ sportSlug: sport }).sort({ verifiedPoints: -1 }).lean();
  res.json({
    sport,
    leaderboard: entries.map((e, i) => ({ rank: i + 1, ...e })),
  });
});

// GOVERNMENT SCHEMES
app.get('/api/schemes', async (req, res) => {
  const { status } = req.query;
  const filter: Record<string, unknown> = {};
  if (status && status !== 'all') filter.availabilityStatus = String(status);
  const schemes = await GovernmentScheme.find(filter).sort({ lastVerifiedAt: -1 }).lean();
  res.json({ schemes });
});

// TNEA COLLEGES
app.get('/api/colleges/search', async (req, res) => {
  const q = String(req.query.q || '').trim();
  const filter = q
    ? { $or: [{ counsellingCode: { $regex: q, $options: 'i' } }, { collegeName: { $regex: q, $options: 'i' } }] }
    : {};
  const colleges = await College.find(filter).limit(15).lean();
  res.json({ colleges });
});

const PORT = Number(process.env.PORT || 5000);
connectDB()
  .then(() => app.listen(PORT, () => console.log(`[ATHLEVA API] Running on port ${PORT}`)))
  .catch((err) => {
    console.error('[ATHLEVA API] Failed to connect to DB:', err.message);
    process.exit(1);
  });
