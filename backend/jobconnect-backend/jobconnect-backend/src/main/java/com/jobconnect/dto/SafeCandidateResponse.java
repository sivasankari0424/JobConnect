
package com.jobconnect.dto;

import java.math.BigDecimal;

public class SafeCandidateResponse {

    private Long candidateId;
    private SafeUserResponse user;
    private String phone;
    private String education;
    private String skills;
    private BigDecimal experienceYears;
    private String location;
    private String profileSummary;

    public SafeCandidateResponse() {
    }

    public SafeCandidateResponse(
            Long candidateId,
            SafeUserResponse user,
            String phone,
            String education,
            String skills,
            BigDecimal experienceYears,
            String location,
            String profileSummary) {

        this.candidateId = candidateId;
        this.user = user;
        this.phone = phone;
        this.education = education;
        this.skills = skills;
        this.experienceYears = experienceYears;
        this.location = location;
        this.profileSummary = profileSummary;
    }

    public Long getCandidateId() {
        return candidateId;
    }

    public void setCandidateId(Long candidateId) {
        this.candidateId = candidateId;
    }

    public SafeUserResponse getUser() {
        return user;
    }

    public void setUser(SafeUserResponse user) {
        this.user = user;
    }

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
