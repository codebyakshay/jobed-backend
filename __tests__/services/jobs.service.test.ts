import * as fs from 'fs';
import { jobsService } from '../../src/services/jobs.service';
import { Job } from '../../src/types/job';

jest.mock('fs');
const mockedFs = jest.mocked(fs);

describe('Jobs Service', () => {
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

  it('should return all jobs', () => {
    const jobs = jobsService.getAllJobs();
    expect(jobs).toHaveLength(2);
    expect(jobs[0].id).toBe('job-001');
  });

  it('should get job by id', () => {
    const job = jobsService.getJobById('job-001');
    expect(job).toBeDefined();
    expect(job?.id).toBe('job-001');

    const notFound = jobsService.getJobById('invalid');
    expect(notFound).toBeUndefined();
  });

  it('should complete a pending job', () => {
    const result = jobsService.completeJob('job-001', 'Fixed the leak.');
    expect(result.success).toBe(true);
    expect(result.job?.status).toBe('completed');
    expect(result.job?.completionNote).toBe('Fixed the leak.');
    expect(result.job?.completedAt).toBeDefined();

    // Verify fs.writeFileSync was called with updated array 
    expect(mockedFs.writeFileSync).toHaveBeenCalledTimes(1);
    const writtenData = JSON.parse(mockedFs.writeFileSync.mock.calls[0][1] as string);
    expect(writtenData[0].status).toBe('completed');
  });

  it('should return error if job not found', () => {
    const result = jobsService.completeJob('invalid', 'Fixed it');
    expect(result.success).toBe(false);
    expect(result.error).toBe('Job not found');
  });

  it('should return error if job already completed', () => {
    const result = jobsService.completeJob('job-002', 'Doing it again');
    expect(result.success).toBe(false);
    expect(result.error).toBe('Job already completed');
  });
});
