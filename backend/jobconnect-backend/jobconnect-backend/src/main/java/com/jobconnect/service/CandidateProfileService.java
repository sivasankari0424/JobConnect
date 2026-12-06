
package com.jobconnect.service;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.jobconnect.dto.CandidateProfileRequest;
import com.jobconnect.entity.CandidateProfile;
import com.jobconnect.entity.User;
import com.jobconnect.repository.CandidateProfileRepository;
import com.jobconnect.repository.UserRepository;

@Service
public class CandidateProfileService {

    private final CandidateProfileRepository candidateProfileRepository;
    private final UserRepository userRepository;

    public CandidateProfileService(
            CandidateProfileRepository candidateProfileRepository,
            UserRepository userRepository) {
        this.candidateProfileRepository = candidateProfileRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public CandidateProfile saveProfile(
            CandidateProfileRequest request,
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        if (!"CANDIDATE".equals(user.getRole())) {
            throw new RuntimeException(
                    "Only candidates can manage candidate profiles");
        }

        CandidateProfile profile = candidateProfileRepository
                .findByUserUserId(user.getUserId())
                .orElseGet(CandidateProfile::new);

        profile.setUser(user);
        profile.setPhone(request.getPhone());
        profile.setEducation(request.getEducation());
        profile.setSkills(request.getSkills());
        profile.setExperienceYears(request.getExperienceYears());
        profile.setLocation(request.getLocation());
        profile.setProfileSummary(request.getProfileSummary());

        return candidateProfileRepository.save(profile);
    }

    public CandidateProfile getProfile(Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        if (!"CANDIDATE".equals(user.getRole())) {
            throw new RuntimeException(
                    "Only candidates can view candidate profiles");
        }

        return candidateProfileRepository
                .findByUserUserId(user.getUserId())
                .orElseThrow(() ->
                        new RuntimeException("Candidate profile not found"));
    }
}

