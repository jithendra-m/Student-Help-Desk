import { motion } from "framer-motion";
import { useTicketStore } from "@/store/ticketStore";
import { StatusBadge, PriorityBadge } from "@/components/StatusBadge";
import { STATUS_LABELS, CATEGORY_LABELS } from "@/types/ticket";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, XCircle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";

export default function StudentDashboard() {
  const user = useAuthStore((s) => s.user);
  const tickets = useTicketStore((s) => s.tickets).filter(t => t.studentEmail === user?.email);
  const confirmTicketResolution = useTicketStore((s) => s.confirmTicketResolution);
  const { toast } = useToast();

  const handleConfirm = (id: string, isFixed: boolean) => {
    confirmTicketResolution(id, isFixed);
    if (isFixed) {
      toast({ title: "Issue Closed", description: "Thank you for confirming the resolution!" });
    } else {
      toast({ title: "Issue Reopened", description: "The staff has been notified that the issue persists." });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back to Home
      </Link>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-foreground">My Tickets</h1>
        <p className="mt-1 text-muted-foreground">Track the status of the issues you have reported.</p>

        <div className="mt-8 space-y-4">
          {tickets.length === 0 ? (
            <div className="rounded-xl border border-border bg-card p-12 text-center">
              <Info className="mx-auto h-10 w-10 text-muted-foreground/40" />
              <p className="mt-3 text-muted-foreground">You haven't reported any issues yet.</p>
              <Link to="/submit">
                <Button className="mt-4 gradient-hero text-primary-foreground">Report an Issue</Button>
              </Link>
            </div>
          ) : (
            tickets.map((ticket) => (
              <div key={ticket.id} className="rounded-xl border border-border bg-card shadow-sm p-6 flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center">
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-display font-bold text-primary text-sm">{ticket.id}</span>
                    <StatusBadge status={ticket.status} />
                    <PriorityBadge priority={ticket.priority} />
                  </div>
                  <h3 className="font-semibold text-lg">{ticket.title}</h3>
                  <p className="text-sm text-muted-foreground">{ticket.description}</p>
                  
                  <div className="flex flex-wrap gap-4 text-xs text-muted-foreground pt-2">
                    <span>{new Date(ticket.createdAt).toLocaleDateString()}</span>
                    <span>•</span>
                    <span>{ticket.location}</span>
                    <span>•</span>
                    <span>{CATEGORY_LABELS[ticket.category]}</span>
                  </div>

                  {ticket.resolution && (
                    <div className="bg-success/10 border border-success/20 rounded-lg p-3 mt-3">
                      <p className="text-xs font-semibold text-success uppercase tracking-wider mb-1">Staff Note</p>
                      <p className="text-sm text-foreground">{ticket.resolution}</p>
                    </div>
                  )}
                </div>

                {ticket.status === 'resolved' && (
                  <div className="w-full sm:w-auto flex flex-col gap-3 bg-muted/50 p-4 rounded-xl border border-border">
                    <p className="text-sm font-medium text-center">Is the issue fixed?</p>
                    <div className="flex gap-2">
                      <Button 
                        onClick={() => handleConfirm(ticket.id, true)}
                        className="flex-1 bg-success hover:bg-success/90 text-white"
                      >
                        <CheckCircle2 className="w-4 h-4 mr-2" /> Yes
                      </Button>
                      <Button 
                        onClick={() => handleConfirm(ticket.id, false)}
                        variant="destructive"
                        className="flex-1"
                      >
                        <XCircle className="w-4 h-4 mr-2" /> No
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
}
