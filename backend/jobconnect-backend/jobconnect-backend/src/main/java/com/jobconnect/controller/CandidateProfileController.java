
package com.jobconnect.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;

import com.jobconnect.dto.CandidateProfileRequest;
import com.jobconnect.dto.SafeCandidateResponse;
import com.jobconnect.dto.SafeResponseMapper;

import com.jobconnect.entity.CandidateProfile;
import com.jobconnect.service.CandidateProfileService;

@RestController
@RequestMapping("/api/candidate")
public class CandidateProfileController {

    private final CandidateProfileService candidateProfileService;

    public CandidateProfileController(
            CandidateProfileService candidateProfileService) {
        this.candidateProfileService = candidateProfileService;
    }

    @GetMapping("/profile")
    public ResponseEntity<SafeCandidateResponse> getProfile(
            Authentication authentication) {

        CandidateProfile profile =
                candidateProfileService.getProfile(authentication);

        return ResponseEntity.ok(
                SafeResponseMapper.toSafeCandidate(profile));
    }

    @PutMapping("/profile")
    public ResponseEntity<SafeCandidateResponse> saveProfile(
            @Valid @RequestBody CandidateProfileRequest request,
            Authentication authentication) {

        CandidateProfile profile =
                candidateProfileService.saveProfile(
                        request, authentication);

        return ResponseEntity.ok(
                SafeResponseMapper.toSafeCandidate(profile));
    }
}
