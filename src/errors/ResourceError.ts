import { HttpStatus } from '@nestjs/common';
import ApiError from './ApiError';

/**
 * Admin-Related Errors
 */
export const NoStaffFoundError = () => {
  throw new ApiError(
    HttpStatus.NOT_FOUND,
    'Staff not found',
    'Staff with the specified ID is not found',
  );
};

export const StaffAlreadyExistsError = () => {
  throw new ApiError(
    HttpStatus.CONFLICT,
    'Staff already exists',
    'There already exists an staff with this email',
  );
};

/**
 * Attendace-Related Errors
 */

export const AttendanceInAlreadyExistsError = () => {
  throw new ApiError(
    HttpStatus.CONFLICT,
    'Attendance already exists',
    'Staff has Already Checked in today',
  );
};

export const AttendanceOutAlreadyExistsError = () => {
  throw new ApiError(
    HttpStatus.CONFLICT,
    'Attendance already exists',
    'Staff has Already Checked out today',
  );
};

export const NoAttendanceFoundError = () => {
  throw new ApiError(
    HttpStatus.NOT_FOUND,
    'Attendance not found',
    'Attendance with the specified ID is not found',
  );
};

/**
 * Auth-Related Errors
 */

export const WrongPasswordError = () => {
  throw new ApiError(
    HttpStatus.UNAUTHORIZED,
    'Wrong password',
    'The password you provided is incorrect',
  );
};
