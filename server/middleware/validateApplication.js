import mongoose from 'mongoose';
import {
  APPLICATION_STATUSES,
  JOB_TYPES,
} from '../models/Application.js';
import { ApiError } from '../utils/ApiError.js';
import { isValidHttpUrl } from '../utils/helpers.js';

const ALLOWED_FIELDS = [
  'companyName',
  'jobTitle',
  'jobType',
  'location',
  'applicationDate',
  'status',
  'jobDescription',
  'jobPostingUrl',
  'hrContact',
  'notes',
];

const SORT_FIELDS = [
  'applicationDate',
  'createdAt',
  'companyName',
  'jobTitle',
  'status',
];

/**
 * Picks only allowed application fields from the request body
 * so clients cannot inject arbitrary keys.
 */
export function pickApplicationFields(body = {}) {
  const sanitized = {};
  for (const field of ALLOWED_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      sanitized[field] =
        typeof body[field] === 'string' ? body[field].trim() : body[field];
    }
  }
  return sanitized;
}

/**
 * Validates that req.params.id is a valid MongoDB ObjectId.
 */
export function validateObjectId(req, res, next) {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return next(new ApiError(400, `Invalid application ID: "${id}".`));
  }
  return next();
}

/**
 * Validates request body for creating a new application (POST).
 */
export function validateCreateApplication(req, res, next) {
  const errors = [];
  const data = pickApplicationFields(req.body);

  if (!data.companyName) {
    errors.push({ field: 'companyName', message: 'Company name is required.' });
  } else if (data.companyName.length > 120) {
    errors.push({
      field: 'companyName',
      message: 'Company name cannot exceed 120 characters.',
    });
  }

  if (!data.jobTitle) {
    errors.push({ field: 'jobTitle', message: 'Job title is required.' });
  } else if (data.jobTitle.length > 120) {
    errors.push({
      field: 'jobTitle',
      message: 'Job title cannot exceed 120 characters.',
    });
  }

  if (data.jobType !== undefined && !JOB_TYPES.includes(data.jobType)) {
    errors.push({
      field: 'jobType',
      message: `Job type must be one of: ${JOB_TYPES.join(', ')}.`,
    });
  }

  if (data.status !== undefined && !APPLICATION_STATUSES.includes(data.status)) {
    errors.push({
      field: 'status',
      message: `Status must be one of: ${APPLICATION_STATUSES.join(', ')}.`,
    });
  }

  if (data.applicationDate !== undefined && data.applicationDate !== '') {
    const parsedDate = new Date(data.applicationDate);
    if (Number.isNaN(parsedDate.getTime())) {
      errors.push({
        field: 'applicationDate',
        message: 'Application date must be a valid date.',
      });
    } else {
      data.applicationDate = parsedDate;
    }
  } else if (data.applicationDate === '') {
    delete data.applicationDate;
  }

  if (data.jobPostingUrl && !isValidHttpUrl(data.jobPostingUrl)) {
    errors.push({
      field: 'jobPostingUrl',
      message: 'Job posting URL must be a valid http:// or https:// URL.',
    });
  }

  if (errors.length > 0) {
    return next(new ApiError(400, 'Validation failed.', errors));
  }

  req.sanitizedBody = data;
  return next();
}

/**
 * Validates request body for updating an existing application (PUT).
 * Supports both full edits and partial updates (e.g. changing status only).
 */
export function validateUpdateApplication(req, res, next) {
  const errors = [];
  const data = pickApplicationFields(req.body);

  if (Object.keys(data).length === 0) {
    return next(
      new ApiError(400, 'Provide at least one valid field to update.')
    );
  }

  if (Object.prototype.hasOwnProperty.call(data, 'companyName')) {
    if (!data.companyName) {
      errors.push({
        field: 'companyName',
        message: 'Company name cannot be empty.',
      });
    } else if (data.companyName.length > 120) {
      errors.push({
        field: 'companyName',
        message: 'Company name cannot exceed 120 characters.',
      });
    }
  }

  if (Object.prototype.hasOwnProperty.call(data, 'jobTitle')) {
    if (!data.jobTitle) {
      errors.push({
        field: 'jobTitle',
        message: 'Job title cannot be empty.',
      });
    } else if (data.jobTitle.length > 120) {
      errors.push({
        field: 'jobTitle',
        message: 'Job title cannot exceed 120 characters.',
      });
    }
  }

  if (data.jobType !== undefined && !JOB_TYPES.includes(data.jobType)) {
    errors.push({
      field: 'jobType',
      message: `Job type must be one of: ${JOB_TYPES.join(', ')}.`,
    });
  }

  if (data.status !== undefined && !APPLICATION_STATUSES.includes(data.status)) {
    errors.push({
      field: 'status',
      message: `Status must be one of: ${APPLICATION_STATUSES.join(', ')}.`,
    });
  }

  if (data.applicationDate !== undefined) {
    if (data.applicationDate === '' || data.applicationDate === null) {
      delete data.applicationDate;
    } else {
      const parsedDate = new Date(data.applicationDate);
      if (Number.isNaN(parsedDate.getTime())) {
        errors.push({
          field: 'applicationDate',
          message: 'Application date must be a valid date.',
        });
      } else {
        data.applicationDate = parsedDate;
      }
    }
  }

  if (data.jobPostingUrl && !isValidHttpUrl(data.jobPostingUrl)) {
    errors.push({
      field: 'jobPostingUrl',
      message: 'Job posting URL must be a valid http:// or https:// URL.',
    });
  }

  if (errors.length > 0) {
    return next(new ApiError(400, 'Validation failed.', errors));
  }

  req.sanitizedBody = data;
  return next();
}

/**
 * Validates query parameters for listing/filtering/sorting applications.
 */
export function validateQueryParams(req, res, next) {
  const { status, jobType, sortBy, order } = req.query;
  const errors = [];

  if (status && status !== 'All' && !APPLICATION_STATUSES.includes(status)) {
    errors.push({
      field: 'status',
      message: `Invalid status filter. Must be one of: ${APPLICATION_STATUSES.join(', ')}.`,
    });
  }

  if (jobType && jobType !== 'All' && !JOB_TYPES.includes(jobType)) {
    errors.push({
      field: 'jobType',
      message: `Invalid jobType filter. Must be one of: ${JOB_TYPES.join(', ')}.`,
    });
  }

  if (sortBy && !SORT_FIELDS.includes(sortBy)) {
    errors.push({
      field: 'sortBy',
      message: `Invalid sortBy field. Must be one of: ${SORT_FIELDS.join(', ')}.`,
    });
  }

  if (order && !['asc', 'desc'].includes(String(order).toLowerCase())) {
    errors.push({
      field: 'order',
      message: 'Invalid order value. Must be "asc" or "desc".',
    });
  }

  if (errors.length > 0) {
    return next(new ApiError(400, 'Invalid query parameters.', errors));
  }

  return next();
}
