import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Wifi, Monitor, AlertTriangle, CheckCircle2, Clock, Users, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTicketStore } from "@/store/ticketStore";
import { useAuthStore } from "@/store/authStore";

const steps = [
  {
    title: "Student Reports Issue",
    description: "Submit complaints online about infrastructure, IT, or campus services.",
    icon: AlertTriangle,
    color: "bg-primary text-primary-foreground",
  },
  {
    title: "Ticket Creation",
    description: "Issue ticket is auto-generated with details logged and assigned to staff.",
    icon: Monitor,
    color: "bg-accent text-accent-foreground",
  },
  {
    title: "Processing & Tracking",
    description: "Staff dashboard to track, update status, and notify students in real-time.",
    icon: Clock,
    color: "bg-secondary text-secondary-foreground",
  },
  {
    title: "Issue Resolution",
    description: "Problem fixed, student confirms, and the ticket is marked closed.",
    icon: CheckCircle2,
    color: "bg-primary text-primary-foreground",
  },
];

const issueTypes = [
  { icon: Monitor, label: "Projector Not Working" },
  { icon: Wifi, label: "Hostel Wi-Fi Issue" },
  { icon: AlertTriangle, label: "Exam Portal Error" },
];

export default function LandingPage() {
  const user = useAuthStore((s) => s.user);
  const tickets = useTicketStore((s) => s.tickets);
  const stats = {
    total: tickets.length,
    resolved: tickets.filter((t) => t.status === "resolved" || t.status === "closed").length,
    inProgress: tickets.filter((t) => t.status === "in_progress").length,
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="gradient-hero relative overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]" />
        <div className="container relative mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-primary-foreground md:text-6xl">
              Campus Issue Tracking
              <br />
              <span className="opacity-80">Made Simple</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/80">
              A transparent workflow for problem resolution — from reporting to fix. Track every complaint with real-time updates.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              {user?.role === 'student' && (
                <>
                  <Link to="/submit">
                    <Button size="lg" className="gradient-accent border-0 text-accent-foreground shadow-elevated hover:opacity-90 text-base px-8">
                      Report an Issue <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link to="/student">
                    <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-base px-8 ml-4">
                      My Tickets
                    </Button>
                  </Link>
                </>
              )}
              {window.location.pathname === '/' && user?.role === 'staff' && (
                <Link to="/dashboard">
                  <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-base px-8">
                    Staff Dashboard
                  </Button>
                </Link>
              )}
              {window.location.pathname === '/' && user?.role === 'admin' && (
                <Link to="/admin">
                  <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-base px-8">
                    Admin Dashboard
                  </Button>
                </Link>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 container mx-auto -mt-12 px-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: "Total Tickets", value: stats.total, icon: BarChart3, cls: "gradient-hero" },
            { label: "Resolved", value: stats.resolved, icon: CheckCircle2, cls: "bg-success" },
            { label: "In Progress", value: stats.inProgress, icon: Users, cls: "bg-accent" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="flex items-center gap-4 rounded-xl bg-card p-6 shadow-elevated"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${s.cls}`}>
                <s.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <p className="text-3xl font-bold font-display text-foreground">{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Common Issues */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-center font-display text-2xl font-bold text-foreground">Common Issues We Handle</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {issueTypes.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-3 rounded-xl border border-border bg-card px-5 py-3 shadow-card">
              <Icon className="h-5 w-5 text-accent" />
              <span className="text-sm font-medium text-foreground">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Flow Steps */}
      <section className="bg-muted/50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center font-display text-2xl font-bold text-foreground md:text-3xl">
            Transparent Workflow for Problem Resolution
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${step.color} shadow-card`}>
                  <step.icon className="h-8 w-8" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                {i < steps.length - 1 && (
                  <ArrowRight className="absolute -right-3 top-8 hidden h-6 w-6 text-muted-foreground/40 md:block" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">
          Facing an issue on campus?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Submit your complaint now and track it until resolution.
        </p>
        <Link to="/submit">
          <Button size="lg" className="mt-8 gradient-hero border-0 text-primary-foreground px-10 text-base shadow-elevated hover:opacity-90">
            Submit Complaint <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2026 CampusFix — Campus Issue Tracking System. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
