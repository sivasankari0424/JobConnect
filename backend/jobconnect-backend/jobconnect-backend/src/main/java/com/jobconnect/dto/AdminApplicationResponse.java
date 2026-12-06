
package com.jobconnect.dto;

import java.time.LocalDateTime;

public class AdminApplicationResponse {

    private Long applicationId;
    private String candidateName;
    private String candidateEmail;
    private String jobTitle;
    private String companyName;
    private String applicationStatus;
    private LocalDateTime appliedAt;

    public AdminApplicationResponse(
            Long applicationId,
            String candidateName,
            String candidateEmail,
            String jobTitle,
            String companyName,
            String applicationStatus,
            LocalDateTime appliedAt) {

        this.applicationId = applicationId;
        this.candidateName = candidateName;
        this.candidateEmail = candidateEmail;
        this.jobTitle = jobTitle;
        this.companyName = companyName;
        this.applicationStatus = applicationStatus;
        this.appliedAt = appliedAt;
    }

    public Long getApplicationId() {
        return applicationId;
    }

    public String getCandidateName() {
        return candidateName;
    }

    public String getCandidateEmail() {
        return candidateEmail;
    }

    public String getJobTitle() {
        return jobTitle;
    }

    public String getCompanyName() {
        return companyName;
    }

    public String getApplicationStatus() {
        return applicationStatus;
    }

    public LocalDateTime getAppliedAt() {
        return appliedAt;
    }
}
