export type JobStatus =
  | "scheduled"
  | "in_progress"
  | "completed"
  | "cancelled";

export type InvoiceStatus = "draft" | "sent" | "paid" | "cancelled";

export interface Profile {
  id: string;
  full_name: string | null;
  phone: string | null;
  preferred_language: "en" | "ms" | "zh";
}

export interface Job {
  id: string;
  customer_id: string;
  title: string;
  description: string | null;
  service_type: string;
  status: JobStatus;
  scheduled_date: string | null;
  completed_date: string | null;
  technician_name: string | null;
  created_at: string;
}

export interface JobStatusEvent {
  id: string;
  job_id: string;
  status: JobStatus;
  note: string | null;
  created_at: string;
}

export interface JobPhoto {
  id: string;
  job_id: string;
  storage_path: string;
  caption: string | null;
  uploaded_at: string;
}

export interface Invoice {
  id: string;
  job_id: string | null;
  customer_id: string;
  amount_cents: number;
  currency: string;
  description: string | null;
  status: InvoiceStatus;
  billplz_bill_id: string | null;
  billplz_paid_at: string | null;
  created_at: string;
}
