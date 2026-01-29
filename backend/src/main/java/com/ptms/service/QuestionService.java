package com.ptms.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ptms.dto.QuestionDTO;
import com.ptms.model.Question;
import com.ptms.model.Test;
import com.ptms.repository.QuestionRepository;
import com.ptms.repository.TestRepository;

import java.util.List;

@Service
public class QuestionService {

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private TestRepository testRepository;

    public Question addQuestion(QuestionDTO dto) {

        Test test = testRepository.findById(dto.getTestId())
                .orElseThrow(() -> new RuntimeException("Test not found"));

        Question question = new Question();
        question.setQuestionText(dto.getQuestionText());
        question.setOptionA(dto.getOptionA());
        question.setOptionB(dto.getOptionB());
        question.setOptionC(dto.getOptionC());
        question.setOptionD(dto.getOptionD());
        question.setCorrectOption(dto.getCorrectOption());
        question.setTest(test);

        return questionRepository.save(question);
    }

    public List<Question> getQuestionsByTest(Long cleanTestId) {
        return questionRepository.findByTestId(cleanTestId);
    }
}
