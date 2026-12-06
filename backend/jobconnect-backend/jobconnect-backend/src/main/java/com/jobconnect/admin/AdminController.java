
package com.jobconnect.admin;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import com.jobconnect.dto.AdminApplicationResponse;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.transaction.annotation.Transactional;
import com.jobconnect.service.JobService;
import com.jobconnect.dto.AdminUserResponse;
import com.jobconnect.dto.AdminJobResponse;
import com.jobconnect.repository.UserRepository;
import com.jobconnect.repository.JobRepository;
import com.jobconnect.repository.ApplicationRepository;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private ApplicationRepository applicationRepository;
    
    @Autowired
    private JobService jobService;

    @GetMapping("/dashboard")
    public String getAdminDashboard() {
        return "Welcome to JobConnect Admin Dashboard!";
    }
 // Public statistics for homepage
    @GetMapping("/public-statistics")
    public Map<String, Long> getPublicStatistics() {

        Map<String, Long> stats = new HashMap<>();

        stats.put("availableJobs",
                jobRepository.countByStatus(
                        com.jobconnect.entity.Job.JobStatus.OPEN
                ));

        stats.put("totalCompanies",
                userRepository.countByRole("RECRUITER"));

        stats.put("totalJobSeekers",
                userRepository.countByRole("CANDIDATE"));

        return stats;
    }

    // Get platform statistics
    @GetMapping("/statistics")
    public Map<String, Long> getStatistics() {

        Map<String, Long> stats = new HashMap<>();

        stats.put("totalUsers", userRepository.count());
        stats.put("totalCandidates",
                userRepository.countByRole("CANDIDATE"));
        stats.put("totalRecruiters",
                userRepository.countByRole("RECRUITER"));
        stats.put("totalJobs", jobRepository.count());
        stats.put("totalApplications",
                applicationRepository.count());

        return stats;
    }

    // Get all registered users for Admin
    @GetMapping("/users")
    public List<AdminUserResponse> getAllUsers() {

        return userRepository.findAll()
                .stream()
                .map(user -> new AdminUserResponse(
                        user.getUserId(),
                        user.getFullName(),
                        user.getEmail(),
                        user.getRole()
                ))
                .collect(Collectors.toList());
    }

    // Get all jobs for Admin
    @Transactional(readOnly = true)
    @GetMapping("/jobs")
    public List<AdminJobResponse> getAllJobs() {
    	System.out.println("ADMIN JOBS API CALLED");

        return jobRepository.findAll()
                .stream()
                .map(job -> new AdminJobResponse(
                        job.getJobId(),
                        job.getJobTitle(),
                        job.getRecruiter().getCompanyName(),
                        job.getJobType().name(),
                        job.getLocation(),
                        job.getStatus().name(),
                        job.getPostedAt()
                ))
                .collect(Collectors.toList());
    }
 // Admin closes any job
    @PutMapping("/jobs/{jobId}/close")
    public String adminCloseJob(@PathVariable Long jobId) {

        jobService.adminCloseJob(jobId);

        return "Job closed successfully by Admin";
    }

 // Get all applications for Admin
 @Transactional(readOnly = true)
 @GetMapping("/applications")
 public List<AdminApplicationResponse> getAllApplications() {

     return applicationRepository.findAll()
             .stream()
             .map(application -> new AdminApplicationResponse(
                     application.getApplicationId(),
                     application.getCandidate().getUser().getFullName(),
                     application.getCandidate().getUser().getEmail(),
                     application.getJob().getJobTitle(),
                     application.getJob().getRecruiter().getCompanyName(),
                     application.getApplicationStatus().name(),
                     application.getAppliedAt()
             ))
             .collect(Collectors.toList());
 }

}
