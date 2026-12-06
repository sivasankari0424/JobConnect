
package com.jobconnect.dto;

import java.time.LocalDateTime;

public class ApplicationResponse {

    private Long applicationId;
    private SafeCandidateResponse candidate;
    private SafeJobResponse job;
    private String coverLetter;
    private String applicationStatus;
    private LocalDateTime appliedAt;

    public ApplicationResponse() {
    }

    public ApplicationResponse(
            Long applicationId,
            SafeCandidateResponse candidate,
            SafeJobResponse job,
            String coverLetter,
            String applicationStatus,
            LocalDateTime appliedAt) {

        this.applicationId = applicationId;
        this.candidate = candidate;
        this.job = job;
        this.coverLetter = coverLetter;
        this.applicationStatus = applicationStatus;
        this.appliedAt = appliedAt;
    }

    public Long getApplicationId() {
        return applicationId;
    }

    public void setApplicationId(Long applicationId) {
        this.applicationId = applicationId;
    }

    public SafeCandidateResponse getCandidate() {
        return candidate;
    }

    public void setCandidate(SafeCandidateResponse candidate) {
        this.candidate = candidate;
    }

    public SafeJobResponse getJob() {
        return job;
    }

    public void setJob(SafeJobResponse job) {
        this.job = job;
    }

    public String getCoverLetter() {
        return coverLetter;
    }

    public void setCoverLetter(String coverLetter) {
        this.coverLetter = coverLetter;
    }

    public String getApplicationStatus() {
        return applicationStatus;
    }

    public void setApplicationStatus(String applicationStatus) {
        this.applicationStatus = applicationStatus;
    }

    public LocalDateTime getAppliedAt() {
        return appliedAt;
    }

    public void setAppliedAt(LocalDateTime appliedAt) {
        this.appliedAt = appliedAt;
    }
}
