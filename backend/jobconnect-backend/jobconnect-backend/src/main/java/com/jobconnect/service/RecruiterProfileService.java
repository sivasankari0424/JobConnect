

package com.jobconnect.service;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.jobconnect.dto.RecruiterProfileRequest;
import com.jobconnect.entity.RecruiterProfile;
import com.jobconnect.entity.User;
import com.jobconnect.repository.RecruiterProfileRepository;
import com.jobconnect.repository.UserRepository;

@Service
public class RecruiterProfileService {

    private final RecruiterProfileRepository recruiterProfileRepository;
    private final UserRepository userRepository;

    public RecruiterProfileService(
            RecruiterProfileRepository recruiterProfileRepository,
            UserRepository userRepository) {
        this.recruiterProfileRepository = recruiterProfileRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public RecruiterProfile saveProfile(
            RecruiterProfileRequest request,
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        if (!"RECRUITER".equals(user.getRole())) {
            throw new RuntimeException(
                    "Only recruiters can manage recruiter profiles");
        }

        RecruiterProfile profile = recruiterProfileRepository
                .findByUserUserId(user.getUserId())
                .orElseGet(RecruiterProfile::new);

        profile.setUser(user);
        profile.setCompanyName(request.getCompanyName());
        profile.setCompanyWebsite(request.getWebsite());
        profile.setCompanyDescription(request.getDescription());
        profile.setCompanyLocation(request.getLocation());
        profile.setContactPhone(request.getPhone());

        return recruiterProfileRepository.save(profile);
    }

    public RecruiterProfile getProfile(Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        if (!"RECRUITER".equals(user.getRole())) {
            throw new RuntimeException(
                    "Only recruiters can view recruiter profiles");
        }

        return recruiterProfileRepository
                .findByUserUserId(user.getUserId())
                .orElseThrow(() ->
                        new RuntimeException("Recruiter profile not found"));
    }
}
