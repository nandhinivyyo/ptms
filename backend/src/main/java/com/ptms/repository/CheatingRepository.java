package com.ptms.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ptms.model.Cheating;

public interface CheatingRepository extends JpaRepository<Cheating, Long> {

    // All cheating for a test
    List<Cheating> findByTest_Id(Long testId);

    // All cheating by a student
    List<Cheating> findByStudent_Id(Long studentId);

    // Department-wise cheating
    List<Cheating> findByStudent_Department(String department);

    // Count cheating per student per test
    long countByStudent_IdAndTest_Id(Long studentId, Long testId);
}
