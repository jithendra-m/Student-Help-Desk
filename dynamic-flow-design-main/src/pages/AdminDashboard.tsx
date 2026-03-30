import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Filter, ShieldCheck, UserPlus, FileText } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTicketStore } from "@/store/ticketStore";
import { StatusBadge, PriorityBadge } from "@/components/StatusBadge";
import { STATUS_LABELS } from "@/types/ticket";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function AdminDashboard() {
  const tickets = useTicketStore((s) => s.tickets);
  const assignTicket = useTicketStore((s) => s.assignTicket);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const { toast } = useToast();

  const filtered = tickets.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.id.toLowerCase().includes(search.toLowerCase()) ||
      t.studentName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAssign = (ticketId: string, assignee: string) => {
    assignTicket(ticketId, assignee);
    toast({ title: "Ticket Assigned", description: `Assigned ticket ${ticketId} to ${assignee}` });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back to Home
      </Link>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-8 w-8 text-primary" />
          <h1 className="font-display text-2xl font-bold text-foreground">Admin Overview</h1>
        </div>
        <p className="mt-1 text-muted-foreground">Monitor all operations and assign issues to staff.</p>

        {/* Stats Summary */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Issues</p>
              <h3 className="text-2xl font-bold">{tickets.length}</h3>
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
              <UserPlus className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Unassigned</p>
              <h3 className="text-2xl font-bold">{tickets.filter(t => !t.assignedTo).length}</h3>
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center text-success">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Resolved</p>
              <h3 className="text-2xl font-bold">{tickets.filter(t => t.status === 'resolved' || t.status === 'closed').length}</h3>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search tickets..."
              className="pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              {Object.entries(STATUS_LABELS).map(([k, v]) => (
                <SelectItem key={k} value={k}>{v}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Tickets Table */}
        <div className="mt-6 bg-card rounded-xl border border-border overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="px-6 py-4 font-medium">Ticket ID</th>
                  <th className="px-6 py-4 font-medium">Title</th>
                  <th className="px-6 py-4 font-medium">Student</th>
                  <th className="px-6 py-4 font-medium">Status / Priority</th>
                  <th className="px-6 py-4 font-medium">Assignee</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map(ticket => (
                  <tr key={ticket.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 font-medium text-primary">{ticket.id}</td>
                    <td className="px-6 py-4">{ticket.title}</td>
                    <td className="px-6 py-4">{ticket.studentName}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <StatusBadge status={ticket.status} />
                        <PriorityBadge priority={ticket.priority} />
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {ticket.assignedTo ? (
                        <span className="text-foreground">{ticket.assignedTo}</span>
                      ) : (
                        <span className="text-muted-foreground italic">Unassigned</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Input 
                          placeholder="Staff Name" 
                          className="h-8 w-32 text-xs"
                          defaultValue={ticket.assignedTo}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleAssign(ticket.id, e.currentTarget.value);
                            }
                          }}
                          onBlur={(e) => {
                            if (e.target.value && e.target.value !== ticket.assignedTo) {
                              handleAssign(ticket.id, e.target.value);
                            }
                          }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                      No tickets match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </motion.div>
    </div>
  );
}
