package com.ptms.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.ptms.dto.AnswerSubmissionDTO;
import com.ptms.model.Attempt;
import com.ptms.service.AttemptService;

@RestController
@RequestMapping("/api/student")
public class AttemptController {

    @Autowired
    private AttemptService attemptService;

    @PostMapping("/submit")
    public ResponseEntity<Attempt> submitTest(@RequestBody AnswerSubmissionDTO dto) {
        return ResponseEntity.ok(attemptService.submitAnswers(dto));
    }
}
