package com.ptms.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.ptms.dto.StudentTestDTO;
import com.ptms.model.Test;
import com.ptms.repository.TestRepository;
import com.ptms.service.StudentService;

@RestController
@RequestMapping("/api/student")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

    @Autowired
    private StudentService studentService;

    @Autowired
    private TestRepository testRepository;

    // 🔹 STUDENT ATTEMPT VIEW (already exists)
    @GetMapping("/tests/{testId}")
    public ResponseEntity<StudentTestDTO> getTest(@PathVariable Long testId) {
        return ResponseEntity.ok(studentService.getTestForStudent(testId));
    }

    // ✅ NEW — GET ALL TESTS
    @GetMapping("/tests")
    public ResponseEntity<List<Test>> getAllTests() {
        return ResponseEntity.ok(testRepository.findAll());
    }

    // ✅ NEW — GET TESTS BY DEPARTMENT
    @GetMapping("/tests/department/{dept}")
    public ResponseEntity<List<Test>> getTestsByDepartment(
            @PathVariable String dept) {

        return ResponseEntity.ok(
                testRepository.findByClassroom_Department(dept)
        );
    }
}
