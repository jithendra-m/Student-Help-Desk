package com.campusfix.backend.dto;

import com.campusfix.backend.model.TicketStatus;
import lombok.Data;

@Data
public class TicketUpdateStatusRequest {
    private TicketStatus status;
    private String resolution;
}
