
package com.jobconnect.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jobconnect.entity.Application;

public interface ApplicationRepository
        extends JpaRepository<Application, Long> {

    boolean existsByCandidateUserUserIdAndJobJobId(
            Long candidateId, Long jobId);

    List<Application> findByCandidateUserUserId(Long candidateId);

    List<Application> findByJobRecruiterUserUserId(Long recruiterId);

    Optional<Application> findByApplicationIdAndCandidateUserUserId(
            Long applicationId, Long candidateId);
    Optional<Application> findByApplicationIdAndJobRecruiterUserUserId(
            Long applicationId, Long recruiterId);
}
