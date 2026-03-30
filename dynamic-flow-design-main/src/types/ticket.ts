export type TicketCategory = "projector" | "wifi" | "exam_portal" | "electrical" | "plumbing" | "other";
export type TicketStatus = "open" | "in_progress" | "pending" | "resolved" | "closed";
export type TicketPriority = "low" | "medium" | "high" | "critical";

export interface Ticket {
  id: string;
  title: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  studentName: string;
  studentEmail: string;
  location: string;
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
  resolution?: string;
}

export const CATEGORY_LABELS: Record<TicketCategory, string> = {
  projector: "Projector Not Working",
  wifi: "Wi-Fi Issue",
  exam_portal: "Exam Portal Error",
  electrical: "Electrical Issue",
  plumbing: "Plumbing Issue",
  other: "Other",
};

export const STATUS_LABELS: Record<TicketStatus, string> = {
  open: "Open",
  in_progress: "In Progress",
  pending: "Pending",
  resolved: "Resolved",
  closed: "Closed",
};

export const PRIORITY_LABELS: Record<TicketPriority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  critical: "Critical",
};
