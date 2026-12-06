
package com.jobconnect.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.jobconnect.entity.Job;

public interface JobRepository extends JpaRepository<Job, Long> {

    List<Job> findByRecruiterUserUserId(Long userId);

    Optional<Job> findByJobIdAndRecruiterUserUserId(
            Long jobId, Long userId);

    // Count jobs by status
    long countByStatus(Job.JobStatus status);

    @Query("""
            SELECT j FROM Job j
            WHERE j.status = com.jobconnect.entity.Job.JobStatus.OPEN
            AND (
                :keyword IS NULL
                OR LOWER(j.jobTitle) LIKE LOWER(CONCAT('%', :keyword, '%'))
                OR LOWER(j.jobDescription) LIKE LOWER(CONCAT('%', :keyword, '%'))
                OR LOWER(j.requiredSkills) LIKE LOWER(CONCAT('%', :keyword, '%'))
            )
            AND (
                :location IS NULL
                OR LOWER(j.location) LIKE LOWER(CONCAT('%', :location, '%'))
            )
            ORDER BY j.postedAt DESC
            """)
    List<Job> searchOpenJobs(
            @Param("keyword") String keyword,
            @Param("location") String location
    );
}

