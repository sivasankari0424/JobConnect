
package com.jobconnect.service;

import java.util.List;
import java.util.Locale;

import org.springframework.stereotype.Service;
import org.springframework.security.core.Authentication;

import com.jobconnect.dto.ApplicationRequest;
import com.jobconnect.dto.ApplicationStatusRequest;
import com.jobconnect.entity.Application;
import com.jobconnect.entity.Application.ApplicationStatus;
import com.jobconnect.entity.CandidateProfile;
import com.jobconnect.entity.Job;
import com.jobconnect.entity.User;
import com.jobconnect.repository.ApplicationRepository;
import com.jobconnect.repository.CandidateProfileRepository;
import com.jobconnect.repository.JobRepository;
import com.jobconnect.repository.UserRepository;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final CandidateProfileRepository candidateProfileRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;

    public ApplicationService(
            ApplicationRepository applicationRepository,
            CandidateProfileRepository candidateProfileRepository,
            JobRepository jobRepository,
            UserRepository userRepository) {

        this.applicationRepository = applicationRepository;
        this.candidateProfileRepository = candidateProfileRepository;
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
    }

    // Candidate applies for an open job
    public Application applyForJob(
            Long jobId,
            ApplicationRequest request,
            Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!"CANDIDATE".equals(user.getRole())) {
            throw new RuntimeException("Only candidates can apply for jobs");
        }

        CandidateProfile candidate = candidateProfileRepository
                .findByUserUserId(user.getUserId())
                .orElseThrow(() -> new RuntimeException(
                        "Please complete your candidate profile first"));

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        if (job.getStatus() != Job.JobStatus.OPEN) {
            throw new RuntimeException("This job is closed");
        }

        boolean alreadyApplied = applicationRepository
                .existsByCandidateUserUserIdAndJobJobId(
                        user.getUserId(), jobId);

        if (alreadyApplied) {
            throw new RuntimeException("You have already applied for this job");
        }

        Application application = new Application();
        application.setCandidate(candidate);
        application.setJob(job);
        application.setCoverLetter(request.getCoverLetter());
        application.setApplicationStatus(ApplicationStatus.APPLIED);

        return applicationRepository.save(application);
    }

    // Candidate views their applications
    public List<Application> getMyApplications(
            Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!"CANDIDATE".equals(user.getRole())) {
            throw new RuntimeException(
                    "Only candidates can view their applications");
        }

        return applicationRepository
                .findByCandidateUserUserId(user.getUserId());
    }

    // Recruiter views applications for their jobs
    public List<Application> getRecruiterApplications(
            Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!"RECRUITER".equals(user.getRole())) {
            throw new RuntimeException(
                    "Only recruiters can view applications");
        }

        return applicationRepository
                .findByJobRecruiterUserUserId(user.getUserId());
    }

    // Recruiter updates application status
    public Application updateApplicationStatus(
            Long applicationId,
            ApplicationStatusRequest request,
            Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!"RECRUITER".equals(user.getRole())) {
            throw new RuntimeException(
                    "Only recruiters can update application status");
        }

        Application application = applicationRepository
                .findByApplicationIdAndJobRecruiterUserUserId(
                        applicationId, user.getUserId())
                .orElseThrow(() -> new RuntimeException(
                        "Application not found or you are not the job owner"));

        ApplicationStatus newStatus = ApplicationStatus.valueOf(
                request.getStatus().trim().toUpperCase(Locale.ROOT));

        application.setApplicationStatus(newStatus);

        return applicationRepository.save(application);
    }
}
