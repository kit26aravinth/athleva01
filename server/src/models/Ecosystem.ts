import mongoose, { Schema, Document, Types } from 'mongoose';

/* ---------- SPORT ---------- */
export interface ISport extends Document {
  name: string;
  slug: string;
  categories: ('outdoor' | 'indoor' | 'esports')[];
  imageUrl: string;
  description: string;
  playersCount: string;
  difficultyLevel: 'beginner' | 'intermediate' | 'advanced';
  hasInteractivePractice: boolean;
  practiceRoute?: string;
}

const SportSchema = new Schema<ISport>(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true, lowercase: true, index: true },
    categories: [{ type: String, enum: ['outdoor', 'indoor', 'esports'] }],
    imageUrl: { type: String, required: true },
    description: { type: String, required: true },
    playersCount: { type: String, required: true },
    difficultyLevel: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
    hasInteractivePractice: { type: Boolean, default: false },
    practiceRoute: String,
  },
  { timestamps: true }
);

/* ---------- EVENT ---------- */
export interface IEvent extends Document {
  organiserId?: Types.ObjectId;
  title: string;
  sportSlug: string;
  description: string;
  venueName: string;
  district: string;
  eventDate: Date;
  registrationDeadline: Date;
  level: 'district' | 'state' | 'national' | 'international';
  maxParticipants: number;
  registeredCount: number;
  status: 'published' | 'ongoing' | 'completed' | 'cancelled';
}

const EventSchema = new Schema<IEvent>(
  {
    organiserId: { type: Schema.Types.ObjectId, ref: 'User' },
    title: { type: String, required: true },
    sportSlug: { type: String, required: true, lowercase: true, index: true },
    description: { type: String, required: true },
    venueName: { type: String, required: true },
    district: { type: String, required: true },
    eventDate: { type: Date, required: true },
    registrationDeadline: { type: Date, required: true },
    level: { type: String, enum: ['district', 'state', 'national', 'international'], default: 'district' },
    maxParticipants: { type: Number, default: 100 },
    registeredCount: { type: Number, default: 0 },
    status: { type: String, enum: ['published', 'ongoing', 'completed', 'cancelled'], default: 'published' },
  },
  { timestamps: true }
);

/* ---------- LEADERBOARD ---------- */
export interface ILeaderboard extends Document {
  studentName: string;
  sportSlug: string;
  institution: string;
  district: string;
  verifiedPoints: number;
  goldMedals: number;
  silverMedals: number;
  bronzeMedals: number;
}

const LeaderboardSchema = new Schema<ILeaderboard>(
  {
    studentName: { type: String, required: true },
    sportSlug: { type: String, required: true, lowercase: true, index: true },
    institution: { type: String, required: true },
    district: { type: String, required: true },
    verifiedPoints: { type: Number, default: 0, index: true },
    goldMedals: { type: Number, default: 0 },
    silverMedals: { type: Number, default: 0 },
    bronzeMedals: { type: Number, default: 0 },
  },
  { timestamps: true }
);

/* ---------- GOVERNMENT SCHEME ---------- */
export interface IGovernmentScheme extends Document {
  name: string;
  department: string;
  level: 'national' | 'state';
  state?: string;
  description: string;
  benefits: string;
  availabilityStatus: 'open' | 'upcoming' | 'closed' | 'verification_required';
  officialRegistrationUrl: string;
  lastVerifiedAt: Date;
}

const GovernmentSchemeSchema = new Schema<IGovernmentScheme>(
  {
    name: { type: String, required: true, unique: true },
    department: { type: String, required: true },
    level: { type: String, enum: ['national', 'state'], required: true },
    state: String,
    description: { type: String, required: true },
    benefits: { type: String, required: true },
    availabilityStatus: {
      type: String,
      enum: ['open', 'upcoming', 'closed', 'verification_required'],
      default: 'verification_required',
    },
    officialRegistrationUrl: { type: String, required: true },
    lastVerifiedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

/* ---------- TNEA COLLEGE ---------- */
export interface ICollege extends Document {
  counsellingCode: string;
  collegeName: string;
  district: string;
  universityAffiliation: string;
  sourceUrl: string;
}

const CollegeSchema = new Schema<ICollege>(
  {
    counsellingCode: { type: String, required: true, unique: true, index: true },
    collegeName: { type: String, required: true, index: true },
    district: { type: String, required: true },
    universityAffiliation: { type: String, default: 'Anna University' },
    sourceUrl: { type: String, required: true },
  },
  { timestamps: true }
);

export const Sport = mongoose.model<ISport>('Sport', SportSchema);
export const Event = mongoose.model<IEvent>('Event', EventSchema);
export const Leaderboard = mongoose.model<ILeaderboard>('Leaderboard', LeaderboardSchema);
export const GovernmentScheme = mongoose.model<IGovernmentScheme>('GovernmentScheme', GovernmentSchemeSchema);
export const College = mongoose.model<ICollege>('College', CollegeSchema);
