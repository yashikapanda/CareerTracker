import { describe, expect, it } from 'vitest';
import request from 'supertest';
import app from '../app.js';
import Application from '../models/Application.js';
import { escapeRegex, isValidHttpUrl } from '../utils/helpers.js';
import { pickApplicationFields } from '../middleware/validateApplication.js';

describe('Backend Helpers & Security Utilities', () => {
  it('escapeRegex escapes special regular expression characters', () => {
    expect(escapeRegex('C++ (Remote).*?')).toBe('C\\+\\+ \\(Remote\\)\\.\\*\\?');
  });

  it('isValidHttpUrl accepts http/https and rejects unsafe protocols', () => {
    expect(isValidHttpUrl('')).toBe(true);
    expect(isValidHttpUrl('https://stripe.com/jobs')).toBe(true);
    expect(isValidHttpUrl('http://localhost:3000/role')).toBe(true);
    expect(isValidHttpUrl('javascript:alert(1)')).toBe(false);
    expect(isValidHttpUrl('ftp://example.com')).toBe(false);
    expect(isValidHttpUrl('not-a-url')).toBe(false);
  });

  it('pickApplicationFields strips unknown keys and trims strings', () => {
    const picked = pickApplicationFields({
      companyName: '  Frigga  ',
      jobTitle: '  Developer ',
      __proto__: {},
      isAdmin: true,
      extraInjectedField: 'bad',
    });
    expect(picked).toEqual({
      companyName: 'Frigga',
      jobTitle: 'Developer',
    });
    expect(picked.isAdmin).toBeUndefined();
    expect(picked.extraInjectedField).toBeUndefined();
  });
});

describe('Mongoose Application Schema Validation', () => {
  it('applies sensible defaults for optional fields', () => {
    const doc = new Application({
      companyName: 'Stripe',
      jobTitle: 'Software Engineer Intern',
    });
    const error = doc.validateSync();
    expect(error).toBeUndefined();
    expect(doc.jobType).toBe('Full-time');
    expect(doc.status).toBe('Applied');
    expect(doc.location).toBe('');
    expect(doc.applicationDate).toBeInstanceOf(Date);
  });

  it('fails validation when required fields are missing', () => {
    const doc = new Application({});
    const error = doc.validateSync();
    expect(error).toBeDefined();
    expect(error.errors.companyName).toBeDefined();
    expect(error.errors.jobTitle).toBeDefined();
  });

  it('fails validation on invalid status, jobType, and jobPostingUrl', () => {
    const doc = new Application({
      companyName: 'Acme',
      jobTitle: 'Dev',
      status: 'PendingForever',
      jobType: 'Freelance',
      jobPostingUrl: 'javascript:alert(1)',
    });
    const error = doc.validateSync();
    expect(error).toBeDefined();
    expect(error.errors.status).toBeDefined();
    expect(error.errors.jobType).toBeDefined();
    expect(error.errors.jobPostingUrl).toBeDefined();
  });
});

describe('Express API Routing, Validation & Error Handling', () => {
  it('GET /api/health returns 200 with service metadata', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.service).toBe('CareerTrack API');
    expect(res.body.database).toBeDefined();
  });

  it('POST /api/applications returns 400 when required fields are missing', async () => {
    const res = await request(app)
      .post('/api/applications')
      .send({ location: 'Remote' });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.errors.map((e) => e.field)).toEqual(
      expect.arrayContaining(['companyName', 'jobTitle'])
    );
  });

  it('POST /api/applications returns 400 on invalid status, jobType, date, or URL', async () => {
    const res = await request(app).post('/api/applications').send({
      companyName: 'Acme',
      jobTitle: 'Engineer',
      status: 'InvalidStatus',
      jobType: 'Contract',
      applicationDate: 'not-a-date',
      jobPostingUrl: 'javascript:void(0)',
    });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.errors.map((e) => e.field)).toEqual(
      expect.arrayContaining([
        'status',
        'jobType',
        'applicationDate',
        'jobPostingUrl',
      ])
    );
  });

  it('POST /api/applications returns 400 on malformed JSON body', async () => {
    const res = await request(app)
      .post('/api/applications')
      .set('Content-Type', 'application/json')
      .send('{"companyName": "Broken"');
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toMatch(/Invalid JSON/i);
  });

  it('GET /api/applications rejects invalid filter/sort query parameters', async () => {
    const res = await request(app).get(
      '/api/applications?status=Bogus&jobType=Unknown&sortBy=password&order=sideways'
    );
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.errors.map((e) => e.field)).toEqual(
      expect.arrayContaining(['status', 'jobType', 'sortBy', 'order'])
    );
  });

  it('GET/PUT/DELETE /api/applications/:id reject invalid MongoDB ObjectIds with 400', async () => {
    const getRes = await request(app).get('/api/applications/not-an-object-id');
    expect(getRes.status).toBe(400);
    expect(getRes.body.message).toMatch(/Invalid application ID/i);

    const putRes = await request(app)
      .put('/api/applications/bad-id')
      .send({ status: 'Interview' });
    expect(putRes.status).toBe(400);

    const delRes = await request(app).delete('/api/applications/bad-id');
    expect(delRes.status).toBe(400);
  });

  it('PUT /api/applications/:id rejects empty update body with 400', async () => {
    const validId = '507f1f77bcf86cd799439011';
    const res = await request(app).put(`/api/applications/${validId}`).send({});
    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/at least one valid field/i);
  });

  it('PUT /api/applications/:id rejects empty required fields or bad status', async () => {
    const validId = '507f1f77bcf86cd799439011';
    const res = await request(app)
      .put(`/api/applications/${validId}`)
      .send({ companyName: '   ', status: 'Nope' });
    expect(res.status).toBe(400);
    expect(res.body.errors.map((e) => e.field)).toEqual(
      expect.arrayContaining(['companyName', 'status'])
    );
  });

  it('returns 404 JSON for unknown API routes', async () => {
    const res = await request(app).get('/api/does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toMatch(/Route not found/i);
  });
});
