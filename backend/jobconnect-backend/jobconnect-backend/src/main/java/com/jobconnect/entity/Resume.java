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
import jakarta.persistence.PrePersist;
@Entity
@Table(name = "resumes")
public class Resume {
	 @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    @Column(name = "resume_id")
	    private Long resumeId;

	    @ManyToOne
	    @JoinColumn(name = "candidate_id", nullable = false)
	    private CandidateProfile candidate;

	    @Column(name = "file_name", nullable = false, length = 255)
	    private String fileName;

	    @Column(name = "file_path", nullable = false, length = 500)
	    private String filePath;

	    @Column(name = "uploaded_at", updatable = false)
	    private LocalDateTime uploadedAt;

	    @Column(name = "is_default")
	    private Boolean isDefault = false;
	    @PrePersist
	    public void onCreate() {
	        uploadedAt = LocalDateTime.now();
	    }

	    // Getters and Setters

	    public Long getResumeId() {
	        return resumeId;
	    }

	    public void setResumeId(Long resumeId) {
	        this.resumeId = resumeId;
	    }

	    public CandidateProfile getCandidate() {
	        return candidate;
	    }

	    public void setCandidate(CandidateProfile candidate) {
	        this.candidate = candidate;
	    }

	    public String getFileName() {
	        return fileName;
	    }

	    public void setFileName(String fileName) {
	        this.fileName = fileName;
	    }

	    public String getFilePath() {
	        return filePath;
	    }

	    public void setFilePath(String filePath) {
	        this.filePath = filePath;
	    }

	    public LocalDateTime getUploadedAt() {
	        return uploadedAt;
	    }

	    public void setUploadedAt(LocalDateTime uploadedAt) {
	        this.uploadedAt = uploadedAt;
	    }

	    public Boolean getIsDefault() {
	        return isDefault;
	    }

	    public void setIsDefault(Boolean isDefault) {
	        this.isDefault = isDefault;
	    }
}
