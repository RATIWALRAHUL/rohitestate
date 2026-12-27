import mongoose, { Schema, type Model } from "mongoose";

export interface IAdminUser {
  name: string;
  email: string;
  passwordHash: string;
  role: "admin";
  resetTokenHash?: string;
  resetTokenExpiry?: Date;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const AdminUserSchema = new Schema<IAdminUser>(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 160,
    },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["admin"], default: "admin" },
    resetTokenHash: { type: String, default: undefined },
    resetTokenExpiry: { type: Date, default: undefined },
    lastLoginAt: { type: Date, default: undefined },
  },
  { timestamps: true }
);

export const AdminUser: Model<IAdminUser> =
  mongoose.models.AdminUser || mongoose.model<IAdminUser>("AdminUser", AdminUserSchema);
