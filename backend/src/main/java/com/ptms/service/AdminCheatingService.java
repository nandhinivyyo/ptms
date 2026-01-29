package com.ptms.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ptms.model.Cheating;
import com.ptms.repository.CheatingRepository;

@Service
public class AdminCheatingService {

    @Autowired
    private CheatingRepository cheatingLogRepository;

    public List<Cheating> getCheatingByTest(Long testId) {
        return cheatingLogRepository.findByTest_Id(testId);
    }

    public List<Cheating> getCheatingByStudent(Long studentId) {
        return cheatingLogRepository.findByStudent_Id(studentId);
    }

    public List<Cheating> getCheatingByDepartment(String department) {
        return cheatingLogRepository.findByStudent_Department(department);
    }
}
