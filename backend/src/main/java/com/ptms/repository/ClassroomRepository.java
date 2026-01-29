package com.ptms.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ptms.model.Classroom;

public interface ClassroomRepository extends JpaRepository<Classroom, Long> {
}
