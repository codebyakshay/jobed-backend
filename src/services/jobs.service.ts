import * as fs from "fs";
import * as path from "path";
import { Job } from "../types/job";

const DATA_FILE = path.join(__dirname, "../data/jobs.json");

export class JobsService {
  private getJobsData(): Job[] {
    try {
      const data = fs.readFileSync(DATA_FILE, "utf-8");
      return JSON.parse(data) as Job[];
    } catch (error) {
      console.error("Error reading jobs data:", error);
      return [];
    }
  }

  private saveJobsData(jobs: Job[]): void {
    fs.writeFileSync(DATA_FILE, JSON.stringify(jobs, null, 2), "utf-8");
  }

  public getAllJobs(): Job[] {
    return this.getJobsData();
  }

  public getJobById(id: string): Job | undefined {
    const jobs = this.getJobsData();
    return jobs.find((job) => job.id === id);
  }

  public completeJob(
    id: string,
    completionNote: string,
  ): { success: boolean; job?: Job; error?: string } {
    const jobs = this.getJobsData();
    const jobIndex = jobs.findIndex((job) => job.id === id);

    if (jobIndex === -1) {
      return { success: false, error: "Job not found" };
    }

    const job = jobs[jobIndex];

    if (job.status === "completed") {
      return { success: false, error: "Job already completed" };
    }

    job.status = "completed";
    job.completionNote = completionNote;
    job.completedAt = new Date().toISOString();

    jobs[jobIndex] = job;
    this.saveJobsData(jobs);

    return { success: true, job };
  }
}

export const jobsService = new JobsService();
