export interface Job {
  id: string;
  title: string;
  timeWindow: string;
  area: string;
  status: JobStatus;
  customerNote: string;
  completedAt?: string;
  completionNote?: string;
}

export type JobStatus = "pending" | "in_progress" | "completed";

export interface CompleteJobRequest {
  note: string;
}

export interface ErrorResponse {
  error: string;
}

export interface SuccessResponse<T> {
  data: T;
  message: string;
}
