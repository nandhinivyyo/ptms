package com.ptms.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ptms.model.Question;

import java.util.List;

public interface QuestionRepository extends JpaRepository<Question, Long> {
    List<Question> findByTestId(Long cleanTestId);
}
