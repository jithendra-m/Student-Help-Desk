package com.campusfix.backend.controller;

import com.campusfix.backend.dto.TicketRequest;
import com.campusfix.backend.dto.TicketUpdateStatusRequest;
import com.campusfix.backend.model.Role;
import com.campusfix.backend.model.Ticket;
import com.campusfix.backend.model.TicketStatus;
import com.campusfix.backend.model.User;
import com.campusfix.backend.repository.TicketRepository;
import com.campusfix.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
public class TicketController {

    private final TicketRepository ticketRepository;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<List<Ticket>> getTickets(Principal principal) {
        User user = userRepository.findByEmail(principal.getName()).orElseThrow();

        if (user.getRole() == Role.ADMIN) {
            return ResponseEntity.ok(ticketRepository.findAll());
        } else if (user.getRole() == Role.STAFF) {
            return ResponseEntity.ok(ticketRepository.findByAssignee(user));
        } else {
            return ResponseEntity.ok(ticketRepository.findByStudent(user));
        }
    }

    @PostMapping
    public ResponseEntity<Ticket> createTicket(@RequestBody TicketRequest request, Principal principal) {
        User student = userRepository.findByEmail(principal.getName()).orElseThrow();

        Ticket ticket = Ticket.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .category(request.getCategory())
                .priority(request.getPriority())
                .status(TicketStatus.open)
                .location(request.getLocation())
                .student(student)
                .build();

        return ResponseEntity.ok(ticketRepository.save(ticket));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Ticket> updateStatus(@PathVariable String id, @RequestBody TicketUpdateStatusRequest request) {
        Ticket ticket = ticketRepository.findById(id).orElseThrow();
        ticket.setStatus(request.getStatus());
        if (request.getResolution() != null && !request.getResolution().isEmpty()) {
            ticket.setResolution(request.getResolution());
        }
        return ResponseEntity.ok(ticketRepository.save(ticket));
    }

    @PatchMapping("/{id}/assign/{staffEmail}")
    public ResponseEntity<Ticket> assignTicket(@PathVariable String id, @PathVariable String staffEmail) {
        Ticket ticket = ticketRepository.findById(id).orElseThrow();
        User staff = userRepository.findByEmail(staffEmail).orElseThrow();
        
        ticket.setAssignee(staff);
        return ResponseEntity.ok(ticketRepository.save(ticket));
    }
}
