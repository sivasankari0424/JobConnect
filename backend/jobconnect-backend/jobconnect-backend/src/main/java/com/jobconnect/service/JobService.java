
package com.jobconnect.service;

import java.util.List;
import java.util.Locale;

import org.springframework.stereotype.Service;
import org.springframework.security.core.Authentication;

import com.jobconnect.dto.JobRequest;
import com.jobconnect.entity.Job;
import com.jobconnect.entity.Job.JobType;
import com.jobconnect.entity.Job.JobStatus;
import com.jobconnect.entity.User;
import com.jobconnect.entity.RecruiterProfile;
import com.jobconnect.repository.JobRepository;
import com.jobconnect.repository.UserRepository;
import com.jobconnect.repository.RecruiterProfileRepository;

@Service
public class JobService {

    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final RecruiterProfileRepository recruiterProfileRepository;

    public JobService(
            JobRepository jobRepository,
            UserRepository userRepository,
            RecruiterProfileRepository recruiterProfileRepository) {

        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
        this.recruiterProfileRepository = recruiterProfileRepository;
    }

    // Create a new job
    public Job createJob(JobRequest request, Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!"RECRUITER".equals(user.getRole())) {
            throw new RuntimeException("Only recruiters can post jobs");
        }

        RecruiterProfile recruiter = recruiterProfileRepository
                .findByUserUserId(user.getUserId())
                .orElseThrow(() -> new RuntimeException(
                        "Please complete your recruiter profile first"));

        if (request.getSalaryMin() != null
                && request.getSalaryMax() != null
                && request.getSalaryMax().compareTo(request.getSalaryMin()) < 0) {
            throw new RuntimeException(
                    "Maximum salary cannot be less than minimum salary");
        }

        Job job = new Job();

        job.setRecruiter(recruiter);
        job.setJobTitle(request.getJobTitle());
        job.setJobDescription(request.getDescription());
        job.setJobType(JobType.valueOf(
                request.getJobType().trim().toUpperCase(Locale.ROOT)));
        job.setLocation(request.getLocation());
        job.setSalaryMin(request.getSalaryMin());
        job.setSalaryMax(request.getSalaryMax());
        job.setRequiredSkills(request.getRequiredSkills());
        job.setExperienceRequired(request.getExperienceRequired());
        job.setStatus(JobStatus.OPEN);

        return jobRepository.save(job);
    }

    // Get all open jobs
    public List<Job> getOpenJobs() {

        return jobRepository.findAll()
                .stream()
                .filter(job -> job.getStatus() == JobStatus.OPEN)
                .toList();
    }
 // Search open jobs by keyword and location
    public List<Job> searchOpenJobs(String keyword, String location) {

        String searchKeyword = (keyword == null || keyword.isBlank())
                ? null : keyword.trim();

        String searchLocation = (location == null || location.isBlank())
                ? null : location.trim();

        return jobRepository.searchOpenJobs(
                searchKeyword,
                searchLocation
        );
    }

    // Get jobs posted by the logged-in recruiter
    public List<Job> getMyJobs(Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!"RECRUITER".equals(user.getRole())) {
            throw new RuntimeException("Only recruiters can view their jobs");
        }


        return jobRepository.findByRecruiterUserUserId(user.getUserId());
    }

    // Close a job posted by the logged-in recruiter
    public Job closeJob(Long jobId, Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!"RECRUITER".equals(user.getRole())) {
            throw new RuntimeException("Only recruiters can close jobs");
        }

        Job job = jobRepository
                .findByJobIdAndRecruiterUserUserId(jobId, user.getUserId())
                .orElseThrow(() -> new RuntimeException(
                        "Job not found or you are not the owner"));

        job.setStatus(JobStatus.CLOSED);
        return jobRepository.save(job);
    }

    // Admin closes any job
    public Job adminCloseJob(Long jobId) {

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        job.setStatus(JobStatus.CLOSED);

        return jobRepository.save(job);
    }

   
}
