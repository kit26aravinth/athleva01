import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IStudentProfile extends Document {
  userId: Types.ObjectId;
  dateOfBirth?: Date;
  studentCategory: 'school' | 'college' | 'other';
  state: string;
  district: string;
  city: string;
  schoolName?: string;
  tneaCounsellingCode?: string;
  collegeName?: string;
  department?: string;
  preferredSports: string[];
}

const StudentProfileSchema = new Schema<IStudentProfile>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    dateOfBirth: Date,
    studentCategory: { type: String, enum: ['school', 'college', 'other'], default: 'college' },
    state: { type: String, default: 'Tamil Nadu' },
    district: { type: String, default: 'Coimbatore' },
    city: { type: String, default: 'Coimbatore' },
    schoolName: String,
    tneaCounsellingCode: String,
    collegeName: String,
    department: String,
    preferredSports: [{ type: String }],
  },
  { timestamps: true }
);

export interface ICoachProfile extends Document {
  userId: Types.ObjectId;
  sportCategory: string;
  specialization: string;
  coachingExperienceYears: number;
  academyOrOrg: string;
  verificationStatus: 'pending' | 'verified' | 'rejected';
}

const CoachProfileSchema = new Schema<ICoachProfile>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    sportCategory: { type: String, required: true, lowercase: true, trim: true, index: true },
    specialization: { type: String, required: true },
    coachingExperienceYears: { type: Number, default: 1 },
    academyOrOrg: { type: String, default: 'Independent' },
    verificationStatus: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending' },
  },
  { timestamps: true }
);

export interface IOrganiserProfile extends Document {
  userId: Types.ObjectId;
  organisationName: string;
  organisationType: string;
  verificationStatus: 'pending' | 'verified' | 'rejected';
}

const OrganiserProfileSchema = new Schema<IOrganiserProfile>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    organisationName: { type: String, required: true },
    organisationType: { type: String, default: 'Sports Association' },
    verificationStatus: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending' },
  },
  { timestamps: true }
);

export const StudentProfile = mongoose.model<IStudentProfile>('StudentProfile', StudentProfileSchema);
export const CoachProfile = mongoose.model<ICoachProfile>('CoachProfile', CoachProfileSchema);
export const OrganiserProfile = mongoose.model<IOrganiserProfile>('OrganiserProfile', OrganiserProfileSchema);
