
package com.jobconnect.controller;

import java.util.List;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.security.core.Authentication;

import jakarta.validation.Valid;

import com.jobconnect.dto.ApplicationRequest;
import com.jobconnect.dto.ApplicationStatusRequest;
import com.jobconnect.dto.ApplicationResponse;
import com.jobconnect.dto.SafeResponseMapper;

import com.jobconnect.entity.Application;
import com.jobconnect.service.ApplicationService;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    // Candidate applies for a job
    @PostMapping("/apply/{jobId}")
    public ApplicationResponse applyForJob(
            @PathVariable Long jobId,
            @Valid @RequestBody ApplicationRequest request,
            Authentication authentication) {

        Application application = applicationService.applyForJob(
                jobId, request, authentication);

        return SafeResponseMapper.toApplicationResponse(application);
    }

    // Candidate views their applications
    @GetMapping("/my-applications")
    public List<ApplicationResponse> getMyApplications(
            Authentication authentication) {

        return applicationService.getMyApplications(authentication)
                .stream()
                .map(SafeResponseMapper::toApplicationResponse)
                .toList();
    }

    // Recruiter views applications for their jobs
    @GetMapping("/recruiter-applications")
    public List<ApplicationResponse> getRecruiterApplications(
            Authentication authentication) {

        return applicationService.getRecruiterApplications(authentication)
                .stream()
                .map(SafeResponseMapper::toApplicationResponse)
                .toList();
    }

    // Recruiter updates application status
    @PutMapping("/{applicationId}/status")
    public ApplicationResponse updateApplicationStatus(
            @PathVariable Long applicationId,
            @Valid @RequestBody ApplicationStatusRequest request,
            Authentication authentication) {

        Application application =
                applicationService.updateApplicationStatus(
                        applicationId, request, authentication);

        return SafeResponseMapper.toApplicationResponse(application);
    }
}
