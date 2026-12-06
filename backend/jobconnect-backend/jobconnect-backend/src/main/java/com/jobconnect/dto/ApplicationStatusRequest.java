
package com.jobconnect.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public class ApplicationStatusRequest {

    @NotBlank(message = "Application status is required")
    @Pattern(
        regexp = "UNDER_REVIEW|SHORTLISTED|REJECTED",
        message = "Status must be UNDER_REVIEW, SHORTLISTED or REJECTED"
    )
    private String status;

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
