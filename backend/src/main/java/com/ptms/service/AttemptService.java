package com.ptms.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ptms.dto.AnswerSubmissionDTO;
import com.ptms.model.Attempt;
import com.ptms.model.Question;
import com.ptms.model.Test;
import com.ptms.model.User;
import com.ptms.repository.*;

import java.time.LocalDateTime;
import java.util.Map;
@Service
public class AttemptService {

    @Autowired
    private AttemptRepository attemptRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TestRepository testRepository;

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private CheatingRepository cheatingLogRepository;

    public Attempt submitAnswers(AnswerSubmissionDTO dto) {

        User student = userRepository.findById(dto.getStudentId())
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Test test = testRepository.findById(dto.getTestId())
                .orElseThrow(() -> new RuntimeException("Test not found"));

        if (dto.getAnswers() == null || dto.getAnswers().isEmpty()) {
            throw new RuntimeException("No answers submitted");
        }

        int score = 0;

        for (Map.Entry<Long, String> entry : dto.getAnswers().entrySet()) {

            Question question = questionRepository.findById(entry.getKey())
                    .orElseThrow(() -> new RuntimeException("Question not found"));

            if (!question.getTest().getId().equals(test.getId())) {
                throw new RuntimeException("Invalid question for test");
            }

            if (question.getCorrectOption()
                    .equalsIgnoreCase(entry.getValue())) {
                score++;
            }
        }

        // 🔥 COUNT CHEATING PROPERLY (THIS WAS BROKEN)
        long cheatingCount = cheatingLogRepository
                .countByStudent_IdAndTest_Id(student.getId(), test.getId());

        boolean disqualified = cheatingCount >= 3;

        Attempt attempt = new Attempt();
        attempt.setStudent(student);
        attempt.setTest(test);
        attempt.setCheatingCount((int) cheatingCount);
        attempt.setDisqualified(disqualified);

        // ❗ IMPORTANT RULE
        if (disqualified) {
            attempt.setScore(0);   // OR null
        } else {
            attempt.setScore(score);
        }

        attempt.setStartTime(LocalDateTime.now());
        attempt.setEndTime(LocalDateTime.now());

        return attemptRepository.save(attempt);
    }
}
