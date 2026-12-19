import mongoose, { Schema, Document } from 'mongoose';

export type UserRole = 'student' | 'coach' | 'organiser' | 'admin';

export interface IUser extends Document {
  fullName: string;
  email: string;
  mobile: string;
  passwordHash: string;
  role: UserRole;
  isEmailVerified: boolean;
  isMobileVerified: boolean;
  isAccountApproved: boolean;
  isMinor: boolean;
  guardianEmail?: string;
}

const UserSchema = new Schema<IUser>(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    mobile: { type: String, required: true, unique: true, trim: true, index: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ['student', 'coach', 'organiser', 'admin'], required: true, index: true },
    isEmailVerified: { type: Boolean, default: false },
    isMobileVerified: { type: Boolean, default: false },
    isAccountApproved: { type: Boolean, default: true },
    isMinor: { type: Boolean, default: false },
    guardianEmail: { type: String, lowercase: true, trim: true },
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>('User', UserSchema);
