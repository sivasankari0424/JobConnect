
package com.jobconnect.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class SafeJobResponse {

    private Long jobId;
    private SafeRecruiterResponse recruiter;
    private String jobTitle;
    private String jobDescription;
    private String jobType;
    private String location;
    private BigDecimal salaryMin;
    private BigDecimal salaryMax;
    private String requiredSkills;
    private String experienceRequired;
    private String status;
    private LocalDateTime postedAt;

    public SafeJobResponse() {
    }

    public SafeJobResponse(
            Long jobId,
            SafeRecruiterResponse recruiter,
            String jobTitle,
            String jobDescription,
            String jobType,
            String location,
            BigDecimal salaryMin,
            BigDecimal salaryMax,
            String requiredSkills,
            String experienceRequired,
            String status,
            LocalDateTime postedAt) {

        this.jobId = jobId;
        this.recruiter = recruiter;
        this.jobTitle = jobTitle;
        this.jobDescription = jobDescription;
        this.jobType = jobType;
        this.location = location;
        this.salaryMin = salaryMin;
        this.salaryMax = salaryMax;
        this.requiredSkills = requiredSkills;
        this.experienceRequired = experienceRequired;
        this.status = status;
        this.postedAt = postedAt;
    }

    public Long getJobId() {
        return jobId;
    }

    public void setJobId(Long jobId) {
        this.jobId = jobId;
    }

    public SafeRecruiterResponse getRecruiter() {
        return recruiter;
    }

    public void setRecruiter(SafeRecruiterResponse recruiter) {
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

    public String getJobType() {
        return jobType;
    }

    public void setJobType(String jobType) {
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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getPostedAt() {
        return postedAt;
    }

    public void setPostedAt(LocalDateTime postedAt) {
        this.postedAt = postedAt;
    }
}
