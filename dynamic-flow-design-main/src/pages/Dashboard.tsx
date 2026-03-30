import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, MapPin, Calendar, User, ChevronDown, ChevronUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useTicketStore } from "@/store/ticketStore";
import { StatusBadge, PriorityBadge } from "@/components/StatusBadge";
import { TicketStatus, STATUS_LABELS, CATEGORY_LABELS, Ticket } from "@/types/ticket";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function TicketRow({ ticket }: { ticket: Ticket }) {
  const [expanded, setExpanded] = useState(false);
  const [newStatus, setNewStatus] = useState(ticket.status);
  const [assignee, setAssignee] = useState(ticket.assignedTo || "");
  const [resolution, setResolution] = useState(ticket.resolution || "");
  const updateStatus = useTicketStore((s) => s.updateTicketStatus);
  const assignTicket = useTicketStore((s) => s.assignTicket);
  const { toast } = useToast();

  const handleUpdate = () => {
    if (assignee && assignee !== ticket.assignedTo) {
      assignTicket(ticket.id, assignee);
    }
    if (newStatus !== ticket.status) {
      updateStatus(ticket.id, newStatus, newStatus === "resolved" || newStatus === "closed" ? resolution : undefined);
    }
    toast({ title: "Ticket Updated", description: `${ticket.id} has been updated successfully.` });
    setExpanded(false);
  };

  return (
    <motion.div layout className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center gap-4 p-5 text-left hover:bg-muted/30 transition-colors"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="font-display font-bold text-primary text-sm">{ticket.id}</span>
            <StatusBadge status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
          </div>
          <h3 className="mt-1.5 font-semibold text-foreground truncate">{ticket.title}</h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><User className="h-3 w-3" />{ticket.studentName}</span>
            <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{ticket.location}</span>
            <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(ticket.createdAt).toLocaleDateString()}</span>
            <span>{CATEGORY_LABELS[ticket.category]}</span>
          </div>
        </div>
        {expanded ? <ChevronUp className="h-5 w-5 text-muted-foreground" /> : <ChevronDown className="h-5 w-5 text-muted-foreground" />}
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-border"
          >
            <div className="p-5 space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">{ticket.description}</p>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Status</label>
                  <Select value={newStatus} onValueChange={(v) => setNewStatus(v as TicketStatus)}>
                    <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {Object.entries(STATUS_LABELS).map(([k, v]) => (
                        <SelectItem key={k} value={k}>{v}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Assign To</label>
                  <Input className="h-9" placeholder="Team or person" value={assignee} onChange={(e) => setAssignee(e.target.value)} />
                </div>
                <div className="flex items-end">
                  <Button onClick={handleUpdate} className="w-full h-9 gradient-hero border-0 text-primary-foreground hover:opacity-90">
                    Save Changes
                  </Button>
                </div>
              </div>

              {(newStatus === "resolved" || newStatus === "closed") && (
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Resolution Notes</label>
                  <Textarea rows={2} placeholder="How was this resolved?" value={resolution} onChange={(e) => setResolution(e.target.value)} />
                </div>
              )}

              {ticket.resolution && (
                <div className="rounded-lg bg-success/10 p-3">
                  <p className="text-xs font-medium text-success">Resolution</p>
                  <p className="mt-1 text-sm text-foreground">{ticket.resolution}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Dashboard() {
  const tickets = useTicketStore((s) => s.tickets);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = tickets.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.id.toLowerCase().includes(search.toLowerCase()) ||
      t.studentName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = tickets.reduce((acc, t) => {
    acc[t.status] = (acc[t.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back to Home
      </Link>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-foreground">Staff Dashboard</h1>
        <p className="mt-1 text-muted-foreground">Track, manage, and resolve campus issues.</p>

        {/* Status summary pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            onClick={() => setStatusFilter("all")}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              statusFilter === "all" ? "gradient-hero text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            All ({tickets.length})
          </button>
          {Object.entries(STATUS_LABELS).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setStatusFilter(key)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                statusFilter === key ? "gradient-hero text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {label} ({statusCounts[key] || 0})
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative mt-6">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by ticket ID, title, or student name..."
            className="pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Ticket list */}
        <div className="mt-6 space-y-3">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-border bg-card p-12 text-center">
              <Filter className="mx-auto h-10 w-10 text-muted-foreground/40" />
              <p className="mt-3 text-muted-foreground">No tickets match your filters.</p>
            </div>
          ) : (
            filtered.map((ticket) => <TicketRow key={ticket.id} ticket={ticket} />)
          )}
        </div>
      </motion.div>
    </div>
  );
}
