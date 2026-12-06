
package com.jobconnect.dto;

import com.jobconnect.entity.User;
import com.jobconnect.entity.CandidateProfile;
import com.jobconnect.entity.RecruiterProfile;
import com.jobconnect.entity.Job;
import com.jobconnect.entity.Application;

public class SafeResponseMapper {

    public static SafeUserResponse toSafeUser(User user) {

        if (user == null) {
            return null;
        }

        return new SafeUserResponse(
                user.getUserId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole()
        );
    }

    public static SafeCandidateResponse toSafeCandidate(
            CandidateProfile candidate) {

        if (candidate == null) {
            return null;
        }

        return new SafeCandidateResponse(
                candidate.getCandidateId(),
                toSafeUser(candidate.getUser()),
                candidate.getPhone(),
                candidate.getEducation(),
                candidate.getSkills(),
                candidate.getExperienceYears(),
                candidate.getLocation(),
                candidate.getProfileSummary()
        );
    }

    public static SafeRecruiterResponse toSafeRecruiter(
            RecruiterProfile recruiter) {

        if (recruiter == null) {
            return null;
        }

        return new SafeRecruiterResponse(
                recruiter.getRecruiterId(),
                toSafeUser(recruiter.getUser()),
                recruiter.getCompanyName(),
                recruiter.getCompanyWebsite(),
                recruiter.getCompanyDescription(),
                recruiter.getCompanyLocation(),
                recruiter.getContactPhone()
        );
    }

    public static SafeJobResponse toSafeJob(Job job) {

        if (job == null) {
            return null;
        }

        return new SafeJobResponse(
                job.getJobId(),
                toSafeRecruiter(job.getRecruiter()),
                job.getJobTitle(),
                job.getJobDescription(),
                job.getJobType() == null
                        ? null : job.getJobType().name(),
                job.getLocation(),
                job.getSalaryMin(),
                job.getSalaryMax(),
                job.getRequiredSkills(),
                job.getExperienceRequired(),
                job.getStatus() == null
                        ? null : job.getStatus().name(),
                job.getPostedAt()
        );
    }

    public static ApplicationResponse toApplicationResponse(
            Application application) {

        if (application == null) {
            return null;
        }

        return new ApplicationResponse(
                application.getApplicationId(),
                toSafeCandidate(application.getCandidate()),
                toSafeJob(application.getJob()),
                application.getCoverLetter(),
                application.getApplicationStatus() == null
                        ? null : application.getApplicationStatus().name(),
                application.getAppliedAt()
        );
    }

public static ResumeResponse toResumeResponse(
        com.jobconnect.entity.Resume resume) {

    if (resume == null) {
        return null;
    }

    return new ResumeResponse(
            resume.getResumeId(),
            resume.getFileName(),
            resume.getUploadedAt(),
            resume.getIsDefault()
    );
}

}
