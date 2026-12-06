
package com.jobconnect.controller;

import java.util.List;

import org.springframework.http.MediaType;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.jobconnect.dto.ResumeResponse;
import com.jobconnect.dto.SafeResponseMapper;
import com.jobconnect.service.ResumeService;

@RestController
@RequestMapping("/api/resumes")
public class ResumeController {

    private final ResumeService resumeService;

    public ResumeController(ResumeService resumeService) {
        this.resumeService = resumeService;
    }

    // Candidate uploads a resume
    @PostMapping(
        value = "/upload",
        consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResumeResponse uploadResume(
            @RequestParam("file") MultipartFile file,
            Authentication authentication) {

        return SafeResponseMapper.toResumeResponse(
                resumeService.uploadResume(file, authentication)
        );
    }

    // Candidate views their uploaded resumes
    @GetMapping("/my-resumes")
    public List<ResumeResponse> getMyResumes(
            Authentication authentication) {

        return resumeService.getMyResumes(authentication)
                .stream()
                .map(SafeResponseMapper::toResumeResponse)
                .toList();
    }
}
