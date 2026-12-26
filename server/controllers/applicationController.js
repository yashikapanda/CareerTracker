import Application, {
  APPLICATION_STATUSES,
  JOB_TYPES,
} from '../models/Application.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { escapeRegex } from '../utils/helpers.js';

/**
 * @desc    Get dashboard statistics using MongoDB aggregation
 * @route   GET /api/applications/stats
 */
export const getApplicationStats = asyncHandler(async (req, res) => {
  const [statusCounts, jobTypeCounts, recentApplications] = await Promise.all([
    Application.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),
    Application.aggregate([
      { $group: { _id: '$jobType', count: { $sum: 1 } } },
    ]),
    Application.find()
      .sort({ applicationDate: -1, createdAt: -1 })
      .limit(5)
      .lean(),
  ]);

  const statusMap = Object.fromEntries(
    APPLICATION_STATUSES.map((status) => [status, 0])
  );
  for (const row of statusCounts) {
    if (Object.prototype.hasOwnProperty.call(statusMap, row._id)) {
      statusMap[row._id] = row.count;
    }
  }

  const jobTypeMap = Object.fromEntries(JOB_TYPES.map((type) => [type, 0]));
  for (const row of jobTypeCounts) {
    if (Object.prototype.hasOwnProperty.call(jobTypeMap, row._id)) {
      jobTypeMap[row._id] = row.count;
    }
  }

  const total = Object.values(statusMap).reduce((sum, n) => sum + n, 0);
  const interviewOrBeyond =
    statusMap.Interview + statusMap.Offered;
  const responded =
    statusMap.Shortlisted +
    statusMap.Interview +
    statusMap.Offered +
    statusMap.Rejected;

  res.status(200).json({
    success: true,
    data: {
      total,
      applied: statusMap.Applied,
      shortlisted: statusMap.Shortlisted,
      interviews: statusMap.Interview,
      offers: statusMap.Offered,
      rejections: statusMap.Rejected,
      responseRate: total > 0 ? Math.round((responded / total) * 100) : 0,
      interviewRate:
        total > 0 ? Math.round((interviewOrBeyond / total) * 100) : 0,
      offerRate: total > 0 ? Math.round((statusMap.Offered / total) * 100) : 0,
      byStatus: APPLICATION_STATUSES.map((status) => ({
        status,
        count: statusMap[status],
      })),
      byJobType: JOB_TYPES.map((jobType) => ({
        jobType,
        count: jobTypeMap[jobType],
      })),
      recentApplications,
    },
  });
});

/**
 * @desc    Get all applications with search, filter, and sort
 * @route   GET /api/applications
 */
export const getApplications = asyncHandler(async (req, res) => {
  const {
    search = '',
    status,
    jobType,
    sortBy = 'applicationDate',
    order = 'desc',
  } = req.query;

  const filter = {};

  if (search.trim()) {
    const safePattern = new RegExp(escapeRegex(search.trim()), 'i');
    filter.$or = [
      { companyName: safePattern },
      { jobTitle: safePattern },
    ];
  }

  if (status && status !== 'All') {
    filter.status = status;
  }

  if (jobType && jobType !== 'All') {
    filter.jobType = jobType;
  }

  const sortDirection = String(order).toLowerCase() === 'asc' ? 1 : -1;
  const sort = { [sortBy]: sortDirection };
  if (sortBy !== 'createdAt') {
    sort.createdAt = -1;
  }

  const applications = await Application.find(filter).sort(sort).lean();

  res.status(200).json({
    success: true,
    count: applications.length,
    data: applications,
  });
});

/**
 * @desc    Get single application by ID
 * @route   GET /api/applications/:id
 */
export const getApplicationById = asyncHandler(async (req, res) => {
  const application = await Application.findById(req.params.id).lean();

  if (!application) {
    throw new ApiError(404, 'Application not found.');
  }

  res.status(200).json({
    success: true,
    data: application,
  });
});

/**
 * @desc    Create a new job application
 * @route   POST /api/applications
 */
export const createApplication = asyncHandler(async (req, res) => {
  const application = await Application.create(req.sanitizedBody);

  res.status(201).json({
    success: true,
    message: 'Application created successfully.',
    data: application,
  });
});

/**
 * @desc    Update an existing job application
 * @route   PUT /api/applications/:id
 */
export const updateApplication = asyncHandler(async (req, res) => {
  const application = await Application.findByIdAndUpdate(
    req.params.id,
    req.sanitizedBody,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!application) {
    throw new ApiError(404, 'Application not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Application updated successfully.',
    data: application,
  });
});

/**
 * @desc    Delete a job application
 * @route   DELETE /api/applications/:id
 */
export const deleteApplication = asyncHandler(async (req, res) => {
  const application = await Application.findByIdAndDelete(req.params.id);

  if (!application) {
    throw new ApiError(404, 'Application not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Application deleted successfully.',
    data: { id: application._id },
  });
});
