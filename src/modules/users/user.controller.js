import multer from 'multer';
import { AuthorizationError } from '../../middleware/error.middleware.js';
import { UserService } from './user.service.js';

const userService = new UserService();

// Avatar upload — 10MB max, images only, streamed to Cloudinary
export const avatarUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => {
    if (/^image\/(jpe?g|png|webp)$/.test(file.mimetype)) return cb(null, true);
    cb(new Error('Only JPG, PNG or WEBP images are allowed'));
  },
}).single('avatar');

export class UserController {
  async getProfile(req, res, next) {
    try {
      const user = await userService.getProfile(req.user.id);

      res.status(200).json({
        success: true,
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  }

  async updateProfile(req, res, next) {
    try {
      // Name/mobile edits are admin-only — users can still change their avatar.
      if (req.body.name !== undefined || req.body.mobile !== undefined) {
        throw new AuthorizationError('Name and mobile can only be updated by admin');
      }
      const user = await userService.updateProfile(req.user.id, req.body);

      res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  }

  async uploadAvatar(req, res, next) {
    try {
      const user = await userService.updateAvatar(req.user.id, req.file);

      res.status(200).json({
        success: true,
        message: 'Avatar updated',
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  }

  async requestWithdrawalPasswordOtp(req, res, next) {
    try {
      await userService.requestWithdrawalPasswordOtp(req.user.id);
      res.status(200).json({ success: true, message: 'OTP sent to your email' });
    } catch (error) {
      next(error);
    }
  }

  async setWithdrawalPassword(req, res, next) {
    try {
      await userService.setWithdrawalPassword(req.user.id, req.body.newPassword, req.body.otp);
      res.status(200).json({ success: true, message: 'Withdrawal password saved' });
    } catch (error) {
      next(error);
    }
  }

  async changePassword(req, res, next) {
    try {
      await userService.changePassword(req.user.id, req.body.currentPassword, req.body.newPassword);
      res.status(200).json({ success: true, message: 'Password changed — please log in again' });
    } catch (error) {
      next(error);
    }
  }

  async listSavedAddresses(req, res, next) {
    try {
      const addresses = await userService.listSavedAddresses(req.user.id);
      res.status(200).json({ success: true, data: { addresses } });
    } catch (error) {
      next(error);
    }
  }

  async addSavedAddress(req, res, next) {
    try {
      const address = await userService.addSavedAddress(req.user.id, req.body);
      res.status(201).json({ success: true, message: 'Address saved', data: { address } });
    } catch (error) {
      next(error);
    }
  }

  async deleteSavedAddress(req, res, next) {
    try {
      await userService.deleteSavedAddress(req.user.id, req.params.id);
      res.status(200).json({ success: true, message: 'Address removed' });
    } catch (error) {
      next(error);
    }
  }
}


export const userController = new UserController();
