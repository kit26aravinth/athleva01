import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { UserRole } from '../models/User';
import { CoachProfile } from '../models/Profiles';

export interface AuthRequest extends Request {
  user?: { id: string; role: UserRole; email: string };
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  const token = header?.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Authentication required.' });

  try {
    req.user = jwt.verify(token, process.env.JWT_ACCESS_SECRET || 'dev_secret') as {
      id: string;
      role: UserRole;
      email: string;
    };
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token.' });
  }
}

export async function enforceCoachSportScope(req: AuthRequest, res: Response, next: NextFunction) {
  if (!req.user || req.user.role !== 'coach') return next();
  const coach = await CoachProfile.findOne({ userId: req.user.id }).lean();
  const requested = String(req.params.sport || '').toLowerCase();
  if (coach && requested && requested !== coach.sportCategory) {
    return res.status(403).json({
      message: `Access restricted: As a ${coach.sportCategory} coach, you can only view ${coach.sportCategory} leaderboards.`,
    });
  }
  next();
}
