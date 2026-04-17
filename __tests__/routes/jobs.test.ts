import request from 'supertest';
import app from '../../src/app';
import * as fs from 'fs';
import { Job } from '../../src/types/job';

jest.mock('fs');
const mockedFs = jest.mocked(fs);

describe('Jobs API Routes', () => {
  const mockJobs: Job[] = [
    {
      id: 'job-001',
      title: 'Kitchen Sink Repair',
      timeWindow: '9:00 AM - 11:00 AM',
      area: 'Koramangala, Bangalore',
      status: 'pending',
      customerNote: 'Leaking pipe under the kitchen sink.'
    },
    {
      id: 'job-002',
      title: 'AC Installation',
      timeWindow: '11:00 AM - 1:00 PM',
      area: 'HSR Layout, Bangalore',
      status: 'completed',
      customerNote: '1.5 ton split AC.',
      completedAt: '2023-01-01T10:00:00.000Z',
      completionNote: 'Done'
    }
  ];

  beforeEach(() => {
    mockedFs.readFileSync.mockReturnValue(JSON.stringify(mockJobs));
    mockedFs.writeFileSync.mockClear();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/jobs', () => {
    it('should return 200 and a list of jobs', async () => {
      const response = await request(app).get('/api/jobs');
      expect(response.status).toBe(200);
      expect(response.body.data).toHaveLength(2);
      expect(response.body.message).toBe('Jobs retrieved successfully');
    });
  });

  describe('POST /api/jobs/:id/complete', () => {
    it('should return 200 if job is successfully completed', async () => {
      const response = await request(app)
        .post('/api/jobs/job-001/complete')
        .send({ note: 'The leak has been fixed permanently' });

      expect(response.status).toBe(200);
      expect(response.body.data.status).toBe('completed');
      expect(response.body.data.completionNote).toBe('The leak has been fixed permanently');
      expect(response.body.message).toBe('Job marked as completed');
    });

    it('should return 400 if note is missing', async () => {
      const response = await request(app)
        .post('/api/jobs/job-001/complete')
        .send({});

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Completion note is required');
    });

    it('should return 400 if note is too short', async () => {
      const response = await request(app)
        .post('/api/jobs/job-001/complete')
        .send({ note: '123' });

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Completion note must be at least 5 characters long');
    });

    it('should return 404 if job does not exist', async () => {
      const response = await request(app)
        .post('/api/jobs/invalid-job/complete')
        .send({ note: 'Valid note for an invalid job' });

      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Job not found');
    });

    it('should return 409 if job is already completed', async () => {
      const response = await request(app)
        .post('/api/jobs/job-002/complete')
        .send({ note: 'Adding another note' });

      expect(response.status).toBe(409);
      expect(response.body.error).toBe('Job already completed');
    });
  });
});
