package com.ptms.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ptms.dto.StudentQuestionDTO;
import com.ptms.dto.StudentTestDTO;
import com.ptms.model.Question;
import com.ptms.model.Test;
import com.ptms.repository.TestRepository;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class StudentService {

    @Autowired
    private TestRepository testRepository;

    public StudentTestDTO getTestForStudent(Long testId) {

        Test test = testRepository.findById(testId)
                .orElseThrow(() -> new RuntimeException("Test not found"));

        StudentTestDTO dto = new StudentTestDTO();
        dto.setTestId(test.getId());
        dto.setTitle(test.getTitle());
        dto.setDuration(test.getDuration());

        List<StudentQuestionDTO> questions = test.getQuestions()
                .stream()
                .map(this::mapToStudentQuestion)
                .collect(Collectors.toList());

        dto.setQuestions(questions);

        return dto;
    }

    private StudentQuestionDTO mapToStudentQuestion(Question q) {
        StudentQuestionDTO dto = new StudentQuestionDTO();
        dto.setId(q.getId());
        dto.setQuestionText(q.getQuestionText());
        dto.setOptionA(q.getOptionA());
        dto.setOptionB(q.getOptionB());
        dto.setOptionC(q.getOptionC());
        dto.setOptionD(q.getOptionD());
        return dto;
    }
}
