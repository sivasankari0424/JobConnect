
package com.jobconnect.dto;

import java.time.LocalDateTime;

public class ResumeResponse {

    private Long resumeId;
    private String fileName;
    private LocalDateTime uploadedAt;
    private Boolean isDefault;

    public ResumeResponse() {
    }

    public ResumeResponse(
            Long resumeId,
            String fileName,
            LocalDateTime uploadedAt,
            Boolean isDefault) {

        this.resumeId = resumeId;
        this.fileName = fileName;
        this.uploadedAt = uploadedAt;
        this.isDefault = isDefault;
    }

    public Long getResumeId() {
        return resumeId;
    }

    public void setResumeId(Long resumeId) {
        this.resumeId = resumeId;
    }

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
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
