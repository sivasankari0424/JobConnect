

package com.jobconnect.controller;

import java.util.List;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.security.core.Authentication;

import jakarta.validation.Valid;

import com.jobconnect.dto.JobRequest;
import com.jobconnect.dto.SafeJobResponse;
import com.jobconnect.dto.SafeResponseMapper;

import com.jobconnect.entity.Job;
import com.jobconnect.service.JobService;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobService jobService;

    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    // Recruiter creates a job
    @PostMapping
    public SafeJobResponse createJob(
            @Valid @RequestBody JobRequest request,
            Authentication authentication) {

        Job job = jobService.createJob(request, authentication);

        return SafeResponseMapper.toSafeJob(job);
    }

    // Get all open jobs
    @GetMapping
    public List<SafeJobResponse> getOpenJobs() {

        return jobService.getOpenJobs()
                .stream()
                .map(SafeResponseMapper::toSafeJob)
                .toList();
    }
 // Search open jobs by keyword and location
    @GetMapping("/search")
    public List<SafeJobResponse> searchOpenJobs(
            @org.springframework.web.bind.annotation.RequestParam(required = false)
            String keyword,

            @org.springframework.web.bind.annotation.RequestParam(required = false)
            String location) {

        return jobService.searchOpenJobs(keyword, location)
                .stream()
                .map(SafeResponseMapper::toSafeJob)
                .toList();
    }

    // Get jobs posted by the logged-in recruiter
    @GetMapping("/my-jobs")
    public List<SafeJobResponse> getMyJobs(
            Authentication authentication) {

        return jobService.getMyJobs(authentication)
                .stream()
                .map(SafeResponseMapper::toSafeJob)
                .toList();
    }

    // Recruiter closes their own job
    @PutMapping("/{jobId}/close")
    public SafeJobResponse closeJob(
            @PathVariable Long jobId,
            Authentication authentication) {

        Job job = jobService.closeJob(jobId, authentication);

        return SafeResponseMapper.toSafeJob(job);
    }
}
