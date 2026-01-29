package com.ptms.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.ptms.dto.QuestionDTO;
import com.ptms.model.Question;
import com.ptms.service.QuestionService;

@RestController
@RequestMapping("/api/admin/questions")
@CrossOrigin(origins = "http://localhost:5173") // optional but recommended
public class QuestionController {

    @Autowired
    private QuestionService questionService;

    @PostMapping
    public ResponseEntity<Question> addQuestion(@RequestBody QuestionDTO dto) {
        return ResponseEntity.ok(questionService.addQuestion(dto));
    }

    @GetMapping("/test/{testId}")
    public ResponseEntity<List<Question>> getQuestionsByTest(
            @PathVariable String testId) {

        Long cleanTestId = Long.parseLong(testId.trim());

        return ResponseEntity.ok(
                questionService.getQuestionsByTest(cleanTestId)
        );
    }
}
