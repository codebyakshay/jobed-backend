import { Router } from 'express';
import { jobsController } from '../controllers/jobs.controller';

const router = Router();

// GET /jobs - Retrieve all jobs
router.get('/', jobsController.getJobs.bind(jobsController));

// POST /jobs/:id/complete - Mark a job as completed
router.post('/:id/complete', jobsController.completeJob.bind(jobsController));

export default router;
