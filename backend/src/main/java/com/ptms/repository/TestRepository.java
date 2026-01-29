package com.ptms.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ptms.model.Test;

public interface TestRepository extends JpaRepository<Test, Long> {

    List<Test> findByClassroomId(Long classroomId);
    List<Test> findByClassroom_Department(String department);
}
