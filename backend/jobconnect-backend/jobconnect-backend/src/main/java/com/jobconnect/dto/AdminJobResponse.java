
package com.jobconnect.dto;

import java.time.LocalDateTime;

public class AdminJobResponse {

    private Long jobId;
    private String jobTitle;
    private String companyName;
    private String jobType;
    private String location;
    private String status;
    private LocalDateTime postedAt;

    public AdminJobResponse() {
    }

    public AdminJobResponse(
            Long jobId,
            String jobTitle,
            String companyName,
            String jobType,
            String location,
            String status,
            LocalDateTime postedAt) {

        this.jobId = jobId;
        this.jobTitle = jobTitle;
        this.companyName = companyName;
        this.jobType = jobType;
        this.location = location;
        this.status = status;
        this.postedAt = postedAt;
    }

    public Long getJobId() {
        return jobId;
    }

    public void setJobId(Long jobId) {
        this.jobId = jobId;
    }

    public String getJobTitle() {
        return jobTitle;
    }

    public void setJobTitle(String jobTitle) {
        this.jobTitle = jobTitle;
    }

    public String getCompanyName() {
        return companyName;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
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
