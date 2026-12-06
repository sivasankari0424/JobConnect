package com.jobconnect.entity;
import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Column;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Enumerated;
import jakarta.persistence.EnumType;
import jakarta.persistence.UniqueConstraint;
import jakarta.persistence.PrePersist;

@Entity
@Table(
    name = "applications",
    uniqueConstraints = {
        @UniqueConstraint(
            columnNames = {"candidate_id", "job_id"}
        )
    }
)

public class Application {
	 @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    @Column(name = "application_id")
	    private Long applicationId;

	    @ManyToOne
	    @JoinColumn(name = "candidate_id", nullable = false)
	    private CandidateProfile candidate;

	    @ManyToOne
	    @JoinColumn(name = "job_id", nullable = false)
	    private Job job;
	    
	    @Column(name = "cover_letter", columnDefinition = "TEXT")
	    private String coverLetter;


	    @Enumerated(EnumType.STRING)
	    @Column(name = "application_status")
	    private ApplicationStatus applicationStatus =
	            ApplicationStatus.APPLIED;

	    @Column(name = "applied_at", updatable = false)
	    private LocalDateTime appliedAt;

	    @PrePersist
	    public void onCreate() {
	        appliedAt = LocalDateTime.now();
	    }

	    // Getters and Setters

	    public Long getApplicationId() {
	        return applicationId;
	    }

	    public void setApplicationId(Long applicationId) {
	        this.applicationId = applicationId;
	    }

	    public CandidateProfile getCandidate() {
	        return candidate;
	    }

	    public void setCandidate(CandidateProfile candidate) {
	        this.candidate = candidate;
	    }

	    public Job getJob() {
	        return job;
	    }

	    public void setJob(Job job) {
	        this.job = job;
	    }

	    public String getCoverLetter() {
	        return coverLetter;
	    }

	    public void setCoverLetter(String coverLetter) {
	        this.coverLetter = coverLetter;
	    }

	    public ApplicationStatus getApplicationStatus() {
	        return applicationStatus;
	    }

	    public void setApplicationStatus(ApplicationStatus applicationStatus) {
	        this.applicationStatus = applicationStatus;
	    }

	    public LocalDateTime getAppliedAt() {
	        return appliedAt;
	    }

	    public void setAppliedAt(LocalDateTime appliedAt) {
	        this.appliedAt = appliedAt;
	    }

	    public enum ApplicationStatus {
	        APPLIED,
	        UNDER_REVIEW,
	        SHORTLISTED,
	        REJECTED,
	        WITHDRAWN
	    }

}
