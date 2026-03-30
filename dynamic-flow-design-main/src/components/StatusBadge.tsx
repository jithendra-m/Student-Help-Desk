import { Badge } from "@/components/ui/badge";
import { TicketStatus, TicketPriority, STATUS_LABELS, PRIORITY_LABELS } from "@/types/ticket";
import { cn } from "@/lib/utils";

const statusStyles: Record<TicketStatus, string> = {
  open: "bg-info/15 text-info border-info/30",
  in_progress: "bg-success/15 text-success border-success/30",
  pending: "bg-warning/15 text-warning border-warning/30",
  resolved: "bg-secondary/15 text-secondary border-secondary/30",
  closed: "bg-muted text-muted-foreground border-border",
};

const priorityStyles: Record<TicketPriority, string> = {
  low: "bg-muted text-muted-foreground border-border",
  medium: "bg-info/15 text-info border-info/30",
  high: "bg-accent/15 text-accent border-accent/30",
  critical: "bg-destructive/15 text-destructive border-destructive/30",
};

export function StatusBadge({ status }: { status: TicketStatus }) {
  return (
    <Badge variant="outline" className={cn("font-medium text-xs", statusStyles[status])}>
      {STATUS_LABELS[status]}
    </Badge>
  );
}

export function PriorityBadge({ priority }: { priority: TicketPriority }) {
  return (
    <Badge variant="outline" className={cn("font-medium text-xs", priorityStyles[priority])}>
      {PRIORITY_LABELS[priority]}
    </Badge>
  );
}
