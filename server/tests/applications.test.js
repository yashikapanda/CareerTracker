import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import app from '../app.js';
import Application from '../models/Application.js';

let mongoServer;

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  if (process.env.MONGODB_URI_TEST) {
    await mongoose.connect(process.env.MONGODB_URI_TEST);
  } else {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  }
});

beforeEach(async () => {
  await Application.deleteMany({});
});

afterAll(async () => {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
  }
});

const samplePayload = {
  companyName: 'Frigga Labs',
  jobTitle: 'MERN Stack Developer',
  jobType: 'Full-time',
  location: 'Bengaluru, India',
  applicationDate: '2026-12-20',
  status: 'Applied',
  jobDescription: 'Build full-stack web applications with React, Node, Express, and MongoDB.',
  jobPostingUrl: 'https://example.com/jobs/mern',
  hrContact: 'HR Team (hr@example.com)',
  notes: 'Submitted technical assessment link.',
};

describe('CareerTrack REST API', () => {
  it('GET /api/health returns service status and connected DB', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.database).toBe('connected');
  });

  it('POST /api/applications creates a valid application', async () => {
    const res = await request(app).post('/api/applications').send(samplePayload);
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data._id).toBeDefined();
    expect(res.body.data.companyName).toBe('Frigga Labs');
    expect(res.body.data.status).toBe('Applied');
  });

  it('POST /api/applications rejects missing required fields', async () => {
    const res = await request(app)
      .post('/api/applications')
      .send({ location: 'Remote' });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.errors.map((e) => e.field)).toEqual(
      expect.arrayContaining(['companyName', 'jobTitle'])
    );
  });

  it('POST /api/applications rejects invalid status and URL', async () => {
    const res = await request(app)
      .post('/api/applications')
      .send({
        companyName: 'Acme Corp',
        jobTitle: 'Engineer',
        status: 'HiredForever',
        jobPostingUrl: 'javascript:alert(1)',
      });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.errors.map((e) => e.field)).toEqual(
      expect.arrayContaining(['status', 'jobPostingUrl'])
    );
  });

  it('GET /api/applications lists, searches, filters, and sorts applications', async () => {
    await Application.insertMany([
      {
        companyName: 'Stripe',
        jobTitle: 'Frontend Intern',
        jobType: 'Internship',
        status: 'Interview',
        applicationDate: '2026-12-10',
      },
      {
        companyName: 'Atlassian',
        jobTitle: 'Full-Stack Developer',
        jobType: 'Full-time',
        status: 'Applied',
        applicationDate: '2026-12-22',
      },
      {
        companyName: 'Stripe',
        jobTitle: 'Backend Engineer',
        jobType: 'Full-time',
        status: 'Offered',
        applicationDate: '2026-12-15',
      },
    ]);

    // List all sorted by date desc (default)
    const allRes = await request(app).get('/api/applications');
    expect(allRes.status).toBe(200);
    expect(allRes.body.count).toBe(3);
    expect(allRes.body.data[0].companyName).toBe('Atlassian');

    // Search by company
    const searchCompany = await request(app).get('/api/applications?search=stripe');
    expect(searchCompany.body.count).toBe(2);

    // Search by job title
    const searchTitle = await request(app).get('/api/applications?search=frontend');
    expect(searchTitle.body.count).toBe(1);
    expect(searchTitle.body.data[0].jobTitle).toBe('Frontend Intern');

    // Escape special regex characters safely
    const regexSafe = await request(app).get('/api/applications?search=(.*+?');
    expect(regexSafe.status).toBe(200);
    expect(regexSafe.body.count).toBe(0);

    // Filter by status
    const statusRes = await request(app).get('/api/applications?status=Offered');
    expect(statusRes.body.count).toBe(1);
    expect(statusRes.body.data[0].status).toBe('Offered');

    // Filter by jobType
    const typeRes = await request(app).get('/api/applications?jobType=Internship');
    expect(typeRes.body.count).toBe(1);

    // Sort ascending by date
    const ascRes = await request(app).get(
      '/api/applications?sortBy=applicationDate&order=asc'
    );
    expect(ascRes.body.data[0].jobTitle).toBe('Frontend Intern');
  });

  it('GET /api/applications rejects invalid filter query params', async () => {
    const res = await request(app).get('/api/applications?status=InvalidStatus');
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('GET /api/applications/:id returns details, 400 on invalid ID, 404 when missing', async () => {
    const created = await Application.create(samplePayload);

    const okRes = await request(app).get(`/api/applications/${created._id}`);
    expect(okRes.status).toBe(200);
    expect(okRes.body.data.companyName).toBe('Frigga Labs');

    const badIdRes = await request(app).get('/api/applications/not-a-valid-id');
    expect(badIdRes.status).toBe(400);

    const missingId = new mongoose.Types.ObjectId();
    const notFoundRes = await request(app).get(`/api/applications/${missingId}`);
    expect(notFoundRes.status).toBe(404);
  });

  it('PUT /api/applications/:id updates full details and status only', async () => {
    const created = await Application.create(samplePayload);

    const statusRes = await request(app)
      .put(`/api/applications/${created._id}`)
      .send({ status: 'Interview' });
    expect(statusRes.status).toBe(200);
    expect(statusRes.body.data.status).toBe('Interview');
    expect(statusRes.body.data.companyName).toBe('Frigga Labs');

    const invalidRes = await request(app)
      .put(`/api/applications/${created._id}`)
      .send({ status: 'Unknown' });
    expect(invalidRes.status).toBe(400);

    const emptyRes = await request(app)
      .put(`/api/applications/${created._id}`)
      .send({});
    expect(emptyRes.status).toBe(400);
  });

  it('DELETE /api/applications/:id removes the application from MongoDB', async () => {
    const created = await Application.create(samplePayload);

    const delRes = await request(app).delete(`/api/applications/${created._id}`);
    expect(delRes.status).toBe(200);
    expect(delRes.body.success).toBe(true);

    const checkRes = await request(app).get(`/api/applications/${created._id}`);
    expect(checkRes.status).toBe(404);
  });

  it('GET /api/applications/stats computes accurate real MongoDB aggregations', async () => {
    await Application.insertMany([
      { companyName: 'A', jobTitle: 'Dev', status: 'Applied', jobType: 'Full-time' },
      { companyName: 'B', jobTitle: 'Dev', status: 'Shortlisted', jobType: 'Internship' },
      { companyName: 'C', jobTitle: 'Dev', status: 'Interview', jobType: 'Full-time' },
      { companyName: 'D', jobTitle: 'Dev', status: 'Offered', jobType: 'Part-time' },
      { companyName: 'E', jobTitle: 'Dev', status: 'Rejected', jobType: 'Full-time' },
    ]);

    const res = await request(app).get('/api/applications/stats');
    expect(res.status).toBe(200);
    expect(res.body.data.total).toBe(5);
    expect(res.body.data.applied).toBe(1);
    expect(res.body.data.shortlisted).toBe(1);
    expect(res.body.data.interviews).toBe(1);
    expect(res.body.data.offers).toBe(1);
    expect(res.body.data.rejections).toBe(1);
    expect(res.body.data.responseRate).toBe(80);
    expect(res.body.data.interviewRate).toBe(40);
    expect(res.body.data.offerRate).toBe(20);
    expect(res.body.data.recentApplications).toHaveLength(5);
    expect(res.body.data.byStatus).toHaveLength(5);
    expect(res.body.data.byJobType).toHaveLength(3);
  });

  it('returns 404 JSON for unknown API routes', async () => {
    const res = await request(app).get('/api/unknown-route');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
  });

  it('returns 400 JSON for malformed JSON payload', async () => {
    const res = await request(app)
      .post('/api/applications')
      .set('Content-Type', 'application/json')
      .send('{"companyName": "Bad JSON"');
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });
});
