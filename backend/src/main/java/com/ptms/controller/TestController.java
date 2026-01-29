package com.ptms.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.ptms.dto.TestDTO;
import com.ptms.model.Test;
import com.ptms.service.TestService;

@RestController
@RequestMapping("/api/admin/tests")
public class TestController {

    @Autowired
    private TestService testService;

    // CREATE TEST
    @PostMapping
    public ResponseEntity<Test> createTest(@RequestBody TestDTO dto) {
        return ResponseEntity.ok(testService.createTest(dto));
    }

    // 🔥 ADD THIS — GET TESTS BY CLASSROOM
    @GetMapping("/classroom/{classroomId}")
    public ResponseEntity<List<Test>> getTestsByClassroom(
            @PathVariable Long classroomId) {

        return ResponseEntity.ok(
                testService.getTestsByClassroom(classroomId)
        );
    }
}
