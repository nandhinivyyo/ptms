package com.ptms.controller;

import com.ptms.dto.CheatingRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.ptms.service.CheatingService;

@RestController
@RequestMapping("/api/student/cheating")
public class StudentCheatingController {

    @Autowired
    private CheatingService cheatingService;

    @PostMapping
    public void logCheating(@RequestBody CheatingRequest request) {
        cheatingService.logCheating(
                request.getStudentId(),
                request.getTestId(),
                request.getViolationType()
        );
    }
}
