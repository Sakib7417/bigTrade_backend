import { z } from 'zod';

export const updateProfileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').optional(),
  mobile: z.string().min(10, 'Mobile number must be at least 10 digits').optional(),
  antiPhishingCode: z
    .string()
    .min(4, 'Anti-phishing code must be at least 4 characters')
    .max(20, 'Anti-phishing code must be at most 20 characters')
    .regex(/^[A-Za-z0-9 _-]+$/, 'Only letters, numbers, spaces, - and _ allowed')
    .nullable()
    .optional(),
});

export const savedAddressSchema = z.object({
  label: z.string().min(1, 'Label is required').max(40),
  address: z
    .string()
    .regex(/^(0x[0-9a-fA-F]{40}|T[1-9A-HJ-NP-Za-km-z]{33})$/, 'Invalid BSC (0x…) or Tron (T…) address'),
});

export const setWithdrawalPasswordSchema = z.object({
  newPassword: z.string().min(6, 'Withdrawal password must be at least 6 characters').max(64),
  otp: z.string().min(4).max(10).optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(8, 'Password must be at least 8 characters').max(64),
});
