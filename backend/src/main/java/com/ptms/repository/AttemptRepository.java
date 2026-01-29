package com.ptms.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.ptms.model.Attempt;

public interface AttemptRepository extends JpaRepository<Attempt, Long> {

    // 🏆 Leaderboard
    @Query("""
        SELECT a
        FROM Attempt a
        WHERE a.test.id = :testId
          AND a.disqualified = false
        ORDER BY a.score DESC
    """)
    List<Attempt> findLeaderboardByTest(@Param("testId") Long testId);

    // 📊 Department analytics
    @Query("""
        SELECT 
            a.student.department,
            COUNT(a),
            AVG(a.score),
            MAX(a.score),
            MIN(a.score)
        FROM Attempt a
        WHERE a.test.id = :testId
          AND a.disqualified = false
        GROUP BY a.student.department
    """)
    List<Object[]> getDepartmentAnalytics(@Param("testId") Long testId);
}
