
package com.jobconnect.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jobconnect.entity.Resume;

public interface ResumeRepository extends JpaRepository<Resume, Long> {

    List<Resume> findByCandidateUserUserId(Long candidateId);

    Optional<Resume> findByResumeIdAndCandidateUserUserId(
            Long resumeId, Long candidateId);
}

