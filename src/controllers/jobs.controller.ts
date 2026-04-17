import { Request, Response } from "express";
import { jobsService } from "../services/jobs.service";
import { validateNote } from "../validators/note.validator";
import { CompleteJobRequest } from "../types/job";

export class JobsController {
  public async getJobs(req: Request, res: Response): Promise<void> {
    try {
      // Simulate network latency for frontend loading states
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const jobs = jobsService.getAllJobs();
      res
        .status(200)
        .json({ data: jobs, message: "Jobs retrieved successfully" });
    } catch (error) {
      console.error("Error fetching jobs:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }

  public completeJob(req: Request, res: Response): void {
    const jobId = req.params.id;
    const body: CompleteJobRequest = req.body;

    const validationResult = validateNote(body?.note);

    if (!validationResult.valid) {
      res.status(400).json({ error: validationResult.error });
      return;
    }

    try {
      // Use trimmed note after validation
      const result = jobsService.completeJob(jobId as string, body.note.trim());

      if (!result.success) {
        if (result.error === "Job not found") {
          res.status(404).json({ error: result.error });
          return;
        } else if (result.error === "Job already completed") {
          res.status(409).json({ error: result.error });
          return;
        }
        res.status(400).json({ error: result.error });
        return;
      }

      res
        .status(200)
        .json({ data: result.job, message: "Job marked as completed" });
    } catch (error) {
      console.error("Error completing job:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }
}

export const jobsController = new JobsController();
