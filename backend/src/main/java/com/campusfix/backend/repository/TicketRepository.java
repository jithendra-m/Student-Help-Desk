package com.campusfix.backend.repository;

import com.campusfix.backend.model.Ticket;
import com.campusfix.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TicketRepository extends JpaRepository<Ticket, String> {
    List<Ticket> findByStudent(User student);
    List<Ticket> findByAssignee(User assignee);
}
