
package com.jobconnect.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;

import com.jobconnect.dto.RecruiterProfileRequest;
import com.jobconnect.dto.SafeRecruiterResponse;
import com.jobconnect.dto.SafeResponseMapper;

import com.jobconnect.entity.RecruiterProfile;
import com.jobconnect.service.RecruiterProfileService;

@RestController
@RequestMapping("/api/recruiter")
public class RecruiterProfileController {

    private final RecruiterProfileService recruiterProfileService;

    public RecruiterProfileController(
            RecruiterProfileService recruiterProfileService) {
        this.recruiterProfileService = recruiterProfileService;
    }

    @GetMapping("/profile")
    public ResponseEntity<SafeRecruiterResponse> getProfile(
            Authentication authentication) {

        RecruiterProfile profile =
                recruiterProfileService.getProfile(authentication);

        return ResponseEntity.ok(
                SafeResponseMapper.toSafeRecruiter(profile));
    }

    @PutMapping("/profile")
    public ResponseEntity<SafeRecruiterResponse> saveProfile(
            @Valid @RequestBody RecruiterProfileRequest request,
            Authentication authentication) {

        RecruiterProfile profile =
                recruiterProfileService.saveProfile(
                        request, authentication);

        return ResponseEntity.ok(
                SafeResponseMapper.toSafeRecruiter(profile));
    }
}
