package com.ptms.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ptms.model.Cheating;
import com.ptms.model.Test;
import com.ptms.model.User;
import com.ptms.repository.CheatingRepository;
import com.ptms.repository.TestRepository;
import com.ptms.repository.UserRepository;

@Service
public class CheatingService {

    @Autowired
    private CheatingRepository cheatingRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TestRepository testRepository;

    // 🔹 Log cheating (from frontend)
    public void logCheating(Long studentId, Long testId, String type) {

        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Test test = testRepository.findById(testId)
                .orElseThrow(() -> new RuntimeException("Test not found"));

        Cheating cheating = new Cheating();
        cheating.setStudent(student);
        cheating.setTest(test);
        cheating.setViolationType(type);
        cheating.setViolationTime(LocalDateTime.now());

        cheatingRepository.save(cheating);
    }

    // 🔹 Admin views
    public List<Cheating> getByTest(Long testId) {
        return cheatingRepository.findByTest_Id(testId);
    }

    public List<Cheating> getByStudent(Long studentId) {
        return cheatingRepository.findByStudent_Id(studentId);
    }

    public List<Cheating> getByDepartment(String dept) {
        return cheatingRepository.findByStudent_Department(dept);
    }
}
