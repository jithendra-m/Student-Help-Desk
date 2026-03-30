package com.campusfix.backend.dto;

import com.campusfix.backend.model.TicketCategory;
import com.campusfix.backend.model.TicketPriority;
import lombok.Data;

@Data
public class TicketRequest {
    private String title;
    private String description;
    private TicketCategory category;
    private TicketPriority priority;
    private String location;
}
