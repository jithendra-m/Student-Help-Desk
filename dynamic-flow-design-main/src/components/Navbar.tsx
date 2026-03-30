import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { TicketCheck, LayoutDashboard, PlusCircle, Home, LogOut, ShieldCheck } from "lucide-react";
import { useAuthStore } from "@/store/authStore";

export default function Navbar() {
  const location = useLocation();
  const { user, signOut } = useAuthStore();

  if (!user) return null;

  const navItems = [{ path: "/", label: "Home", icon: Home }];
  
  if (user.role === "student") {
    navItems.push({ path: "/submit", label: "Report Issue", icon: PlusCircle });
    navItems.push({ path: "/student", label: "My Tickets", icon: LayoutDashboard });
  } else if (user.role === "staff") {
    navItems.push({ path: "/dashboard", label: "Staff Dashboard", icon: LayoutDashboard });
  } else if (user.role === "admin") {
    navItems.push({ path: "/admin", label: "Admin Dashboard", icon: ShieldCheck });
  }

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-xl"
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="gradient-hero flex h-9 w-9 items-center justify-center rounded-lg">
            <TicketCheck className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-lg font-bold text-foreground">CampusFix</span>
        </Link>
        <div className="flex items-center gap-1">
          {navItems.map(({ path, label, icon: Icon }) => {
            const active = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`relative flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{label}</span>
                {active && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-lg bg-primary/10"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
          
          <button 
            onClick={() => signOut()}
            className="ml-2 flex items-center justify-center text-muted-foreground hover:text-destructive p-2 rounded-full hover:bg-destructive/10 transition-colors"
            title="Sign Out"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
