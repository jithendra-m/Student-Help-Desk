import { create } from "zustand";
import { Ticket, TicketStatus } from "@/types/ticket";
import { api } from "@/lib/api";

interface TicketStore {
  tickets: Ticket[];
  isLoading: boolean;
  fetchTickets: () => Promise<void>;
  addTicket: (ticket: Omit<Ticket, "id" | "createdAt" | "updatedAt" | "status" | "studentName" | "studentEmail">) => Promise<Ticket | null>;
  updateTicketStatus: (id: string, status: TicketStatus, resolution?: string) => Promise<void>;
  assignTicket: (id: string, assignedToEmail: string) => Promise<void>;
  confirmTicketResolution: (id: string, confirm: boolean) => Promise<void>;
  getTicket: (id: string) => Ticket | undefined;
}

// Helper to map Spring DB ticket to Frontend Ticket
const mapApiToTicket = (apiTicket: any): Ticket => {
  return {
    id: apiTicket.id,
    title: apiTicket.title,
    description: apiTicket.description,
    category: apiTicket.category.toLowerCase(),
    priority: apiTicket.priority.toLowerCase(),
    status: apiTicket.status.toLowerCase(),
    location: apiTicket.location,
    // The Spring API returns student object
    studentName: apiTicket.student?.fullName || apiTicket.student?.email || "Unknown Student",
    studentEmail: apiTicket.student?.email || "Unknown Email",
    createdAt: apiTicket.createdAt,
    updatedAt: apiTicket.updatedAt,
    // Spring API returns assignee object
    assignedTo: apiTicket.assignee?.fullName || apiTicket.assignee?.email || undefined,
    resolution: apiTicket.resolution,
  };
};

export const useTicketStore = create<TicketStore>((set, get) => ({
  tickets: [],
  isLoading: false,
  
  fetchTickets: async () => {
    set({ isLoading: true });
    try {
      const { data } = await api.get("/tickets");
      const mapped = data.map(mapApiToTicket);
      set({ tickets: mapped, isLoading: false });
    } catch (e) {
      console.error("Failed to fetch tickets:", e);
      set({ isLoading: false });
    }
  },

  addTicket: async (requestData) => {
    try {
      const { data: inserted } = await api.post("/tickets", requestData);
      const newTicket = mapApiToTicket(inserted);
      set((s) => ({ tickets: [newTicket, ...s.tickets] }));
      return newTicket;
    } catch (e) {
      console.error("Failed to add ticket", e);
      return null;
    }
  },

  updateTicketStatus: async (id, status, resolution) => {
    // Optimistic update
    set((s) => ({
      tickets: s.tickets.map((t) =>
        t.id === id ? { ...t, status, resolution: resolution ?? t.resolution, updatedAt: new Date().toISOString() } : t
      ),
    }));
    
    try {
      await api.patch(`/tickets/${id}/status`, { status: status.toUpperCase(), resolution });
    } catch (e) {
      console.error("Failed to update status", e);
    }
  },

  assignTicket: async (id, assignedToEmail) => {
    // Optimistic:
    set((s) => ({
      tickets: s.tickets.map((t) =>
        t.id === id ? { ...t, assignedTo: assignedToEmail, status: "in_progress", updatedAt: new Date().toISOString() } : t
      ),
    }));

    try {
      await api.patch(`/tickets/${id}/assign/${assignedToEmail}`);
    } catch (e) {
      console.error("Failed to assign", e);
    }
  },

  confirmTicketResolution: async (id, confirm) => {
    const status = confirm ? "closed" : "open";
    const resolutionNote = confirm ? undefined : "Student rejected the resolution.";
    
    // Optimistic
    set((s) => ({
      tickets: s.tickets.map((t) =>
        t.id === id ? { 
          ...t, 
          status, 
          resolution: resolutionNote ?? t.resolution,
          updatedAt: new Date().toISOString() 
        } : t
      ),
    }));

    try {
      await api.patch(`/tickets/${id}/status`, { status: status.toUpperCase(), resolution: resolutionNote });
    } catch (e) {
      console.error("Failed to confirm", e);
    }
  },

  getTicket: (id) => get().tickets.find((t) => t.id === id),
}));
