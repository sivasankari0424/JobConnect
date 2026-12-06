package com.jobconnect.entity;
import java.math.BigDecimal;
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
import jakarta.persistence.PrePersist;

@Entity
@Table(name = "jobs")
public class Job {
	
	 @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    @Column(name = "job_id")
	    private Long jobId;

	    @ManyToOne
	    @JoinColumn(name = "recruiter_id", nullable = false)
	    private RecruiterProfile recruiter;

	    @Column(name = "job_title", nullable = false, length = 150)
	    private String jobTitle;

	    @Column(name = "job_description", nullable = false, columnDefinition = "TEXT")
	    private String jobDescription;

	    @Enumerated(EnumType.STRING)
	    @Column(name = "job_type", nullable = false)
	    private JobType jobType;
	    
	    @Column(length = 150)
	    private String location;

	    @Column(name = "salary_min", precision = 12, scale = 2)
	    private BigDecimal salaryMin;

	    @Column(name = "salary_max", precision = 12, scale = 2)
	    private BigDecimal salaryMax;

	    @Column(name = "required_skills", columnDefinition = "TEXT")
	    private String requiredSkills;

	    @Column(name = "experience_required", length = 100)
	    private String experienceRequired;

	    @Enumerated(EnumType.STRING)
	    private JobStatus status = JobStatus.OPEN;

	    @Column(name = "posted_at", updatable = false)
	    private LocalDateTime postedAt;

	    @PrePersist
	    public void onCreate() {
	        postedAt = LocalDateTime.now();
	    }

	    // Getters and Setters

	    public Long getJobId() {
	        return jobId;
	    }

	    public void setJobId(Long jobId) {
	        this.jobId = jobId;
	    }

	    public RecruiterProfile getRecruiter() {
	        return recruiter;
	    }

	    public void setRecruiter(RecruiterProfile recruiter) {
	        this.recruiter = recruiter;
	    }

	    public String getJobTitle() {
	        return jobTitle;
	    }

	    public void setJobTitle(String jobTitle) {
	        this.jobTitle = jobTitle;
	    }

	    public String getJobDescription() {
	        return jobDescription;
	    }

	    public void setJobDescription(String jobDescription) {
	        this.jobDescription = jobDescription;
	    }

	    public JobType getJobType() {
	        return jobType;
	    }

	    public void setJobType(JobType jobType) {
	        this.jobType = jobType;
	    }

	    public String getLocation() {
	        return location;
	    }

	    public void setLocation(String location) {
	        this.location = location;
	    }

	    public BigDecimal getSalaryMin() {
	        return salaryMin;
	    }

	    public void setSalaryMin(BigDecimal salaryMin) {
	        this.salaryMin = salaryMin;
	    }

	    public BigDecimal getSalaryMax() {
	        return salaryMax;
	    }

	    public void setSalaryMax(BigDecimal salaryMax) {
	        this.salaryMax = salaryMax;
	    }

	    public String getRequiredSkills() {
	        return requiredSkills;
	    }

	    public void setRequiredSkills(String requiredSkills) {
	        this.requiredSkills = requiredSkills;
	    }

	    public String getExperienceRequired() {
	        return experienceRequired;
	    }

	    public void setExperienceRequired(String experienceRequired) {
	        this.experienceRequired = experienceRequired;
	    }

	    public JobStatus getStatus() {
	        return status;
	    }

	    public void setStatus(JobStatus status) {
	        this.status = status;
	    }

	    public LocalDateTime getPostedAt() {
	        return postedAt;
	    }

	    public void setPostedAt(LocalDateTime postedAt) {
	        this.postedAt = postedAt;
	    }

	    public enum JobType {
	        FULL_TIME, PART_TIME, INTERNSHIP, CONTRACT
	    }

	    public enum JobStatus {
	        OPEN, CLOSED
	    }
	

}
