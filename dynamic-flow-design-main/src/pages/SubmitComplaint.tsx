import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Send, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTicketStore } from "@/store/ticketStore";
import { TicketCategory, TicketPriority, CATEGORY_LABELS, PRIORITY_LABELS } from "@/types/ticket";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

export default function SubmitComplaint() {
  const navigate = useNavigate();
  const addTicket = useTicketStore((s) => s.addTicket);
  const { toast } = useToast();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "" as TicketCategory | "",
    priority: "medium" as TicketPriority,
    location: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.category) return;

    const ticket = await addTicket({
      ...form,
      category: form.category as TicketCategory,
    });

    if (ticket) {
      toast({
        title: "Complaint Submitted!",
        description: `Your ticket ${ticket.id} has been created. You'll be notified of updates.`,
      });
      navigate("/");
    } else {
      toast({
        title: "Submission Failed",
        description: "There was an error creating your complaint.",
        variant: "destructive"
      });
    }
  };

  const update = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));

  return (
    <div className="container mx-auto max-w-2xl px-4 py-12">
      <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back to Home
      </Link>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="rounded-2xl border border-border bg-card p-8 shadow-elevated">
          <div className="mb-8">
            <h1 className="font-display text-2xl font-bold text-foreground">Report an Issue</h1>
            <p className="mt-2 text-muted-foreground">Fill in the details below and we'll create a ticket for you.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Issue Title</Label>
              <Input id="title" required placeholder="Brief description of the issue" value={form.title} onChange={(e) => update("title", e.target.value)} />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Category</Label>
                <Select required value={form.category} onValueChange={(v) => update("category", v)}>
                  <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                  <SelectContent>
                    {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
                      <SelectItem key={k} value={k}>{v}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Priority</Label>
                <Select value={form.priority} onValueChange={(v) => update("priority", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {Object.entries(PRIORITY_LABELS).map(([k, v]) => (
                      <SelectItem key={k} value={k}>{v}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" required placeholder="Building, Room, Block..." value={form.location} onChange={(e) => update("location", e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="desc">Description</Label>
              <Textarea id="desc" required rows={4} placeholder="Describe the issue in detail..." value={form.description} onChange={(e) => update("description", e.target.value)} />
            </div>

            <Button type="submit" size="lg" className="w-full gradient-hero border-0 text-primary-foreground hover:opacity-90">
              <Send className="mr-2 h-5 w-5" /> Submit Complaint
            </Button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
