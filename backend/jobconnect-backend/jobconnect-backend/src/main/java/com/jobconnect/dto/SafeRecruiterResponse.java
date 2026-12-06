
package com.jobconnect.dto;

public class SafeRecruiterResponse {

    private Long recruiterId;
    private SafeUserResponse user;
    private String companyName;
    private String companyWebsite;
    private String companyDescription;
    private String companyLocation;
    private String contactPhone;

    public SafeRecruiterResponse() {
    }

    public SafeRecruiterResponse(
            Long recruiterId,
            SafeUserResponse user,
            String companyName,
            String companyWebsite,
            String companyDescription,
            String companyLocation,
            String contactPhone) {

        this.recruiterId = recruiterId;
        this.user = user;
        this.companyName = companyName;
        this.companyWebsite = companyWebsite;
        this.companyDescription = companyDescription;
        this.companyLocation = companyLocation;
        this.contactPhone = contactPhone;
    }

    public Long getRecruiterId() {
        return recruiterId;
    }

    public void setRecruiterId(Long recruiterId) {
        this.recruiterId = recruiterId;
    }

    public SafeUserResponse getUser() {
        return user;
    }

    public void setUser(SafeUserResponse user) {
        this.user = user;
    }

    public String getCompanyName() {
        return companyName;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }

    public String getCompanyWebsite() {
        return companyWebsite;
    }

    public void setCompanyWebsite(String companyWebsite) {
        this.companyWebsite = companyWebsite;
    }

    public String getCompanyDescription() {
        return companyDescription;
    }

    public void setCompanyDescription(String companyDescription) {
        this.companyDescription = companyDescription;
    }

    public String getCompanyLocation() {
        return companyLocation;
    }

    public void setCompanyLocation(String companyLocation) {
        this.companyLocation = companyLocation;
    }

    public String getContactPhone() {
        return contactPhone;
    }

    public void setContactPhone(String contactPhone) {
        this.contactPhone = contactPhone;
    }
}
