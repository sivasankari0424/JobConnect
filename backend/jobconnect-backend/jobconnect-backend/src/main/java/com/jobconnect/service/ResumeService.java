
package com.jobconnect.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.jobconnect.entity.CandidateProfile;
import com.jobconnect.entity.Resume;
import com.jobconnect.entity.User;
import com.jobconnect.repository.CandidateProfileRepository;
import com.jobconnect.repository.ResumeRepository;
import com.jobconnect.repository.UserRepository;

@Service
public class ResumeService {

    private final ResumeRepository resumeRepository;
    private final CandidateProfileRepository candidateProfileRepository;
    private final UserRepository userRepository;

    private final Path uploadDirectory =
            Paths.get("uploads", "resumes").toAbsolutePath().normalize();

    public ResumeService(
            ResumeRepository resumeRepository,
            CandidateProfileRepository candidateProfileRepository,
            UserRepository userRepository) {

        this.resumeRepository = resumeRepository;
        this.candidateProfileRepository = candidateProfileRepository;
        this.userRepository = userRepository;
    }

    // Candidate uploads a PDF resume
    public Resume uploadResume(
            MultipartFile file,
            Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!"CANDIDATE".equals(user.getRole())) {
            throw new RuntimeException("Only candidates can upload resumes");
        }

        if (file == null || file.isEmpty()) {
            throw new RuntimeException("Please select a resume file");
        }

        if (file.getSize() > 5 * 1024 * 1024) {
            throw new RuntimeException("Resume file cannot exceed 5 MB");
        }

        String originalFileName = file.getOriginalFilename();

        if (originalFileName == null
                || !originalFileName.toLowerCase().endsWith(".pdf")
                || !"application/pdf".equalsIgnoreCase(file.getContentType())) {
            throw new RuntimeException("Only PDF files are allowed");
        }

        CandidateProfile candidate = candidateProfileRepository
                .findByUserUserId(user.getUserId())
                .orElseThrow(() -> new RuntimeException(
                        "Please complete your candidate profile first"));

        try {
            Files.createDirectories(uploadDirectory);

            String storedFileName = UUID.randomUUID() + ".pdf";

            Path targetPath = uploadDirectory.resolve(storedFileName)
                    .normalize();

            if (!targetPath.startsWith(uploadDirectory)) {
                throw new RuntimeException("Invalid file path");
            }

            Files.copy(file.getInputStream(), targetPath,
                    StandardCopyOption.REPLACE_EXISTING);

            Resume resume = new Resume();
            resume.setCandidate(candidate);
            resume.setFileName(originalFileName);
            resume.setFilePath(targetPath.toString());
            resume.setIsDefault(false);

            return resumeRepository.save(resume);

        } catch (IOException exception) {
            throw new RuntimeException("Unable to save resume file", exception);
        }
    }

    // Candidate views their uploaded resumes
    public List<Resume> getMyResumes(Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!"CANDIDATE".equals(user.getRole())) {
            throw new RuntimeException("Only candidates can view resumes");
        }

        return resumeRepository.findByCandidateUserUserId(user.getUserId());
    }
}
