
package com.jobconnect.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Size;

public class CandidateProfileRequest {

    @Size(max = 20, message = "Phone number cannot exceed 20 characters")
    private String phone;

    @Size(max = 200, message = "Education cannot exceed 200 characters")
    private String education;

    @Size(max = 1000, message = "Skills cannot exceed 1000 characters")
    private String skills;

    @DecimalMin(value = "0.0", message = "Experience cannot be negative")
    private BigDecimal experienceYears;

    @Size(max = 150, message = "Location cannot exceed 150 characters")
    private String location;

    @Size(max = 2000, message = "Profile summary cannot exceed 2000 characters")
    private String profileSummary;

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getEducation() {
        return education;
    }

    public void setEducation(String education) {
        this.education = education;
    }

    public String getSkills() {
        return skills;
    }

    public void setSkills(String skills) {
        this.skills = skills;
    }

    public BigDecimal getExperienceYears() {
        return experienceYears;
    }

    public void setExperienceYears(BigDecimal experienceYears) {
        this.experienceYears = experienceYears;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getProfileSummary() {
        return profileSummary;
    }

    public void setProfileSummary(String profileSummary) {
        this.profileSummary = profileSummary;
    }
}
