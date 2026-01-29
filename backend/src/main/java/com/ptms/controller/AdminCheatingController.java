package com.ptms.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.ptms.model.Cheating;
import com.ptms.service.AdminCheatingService;

@RestController
@RequestMapping("/api/admin/cheating")
public class AdminCheatingController {

    @Autowired
    private AdminCheatingService adminCheatingService;

    @GetMapping("/test/{testId}")
    public List<Cheating> getByTest(@PathVariable Long testId) {
        return adminCheatingService.getCheatingByTest(testId);
    }

    @GetMapping("/student/{studentId}")
    public List<Cheating> getByStudent(@PathVariable Long studentId) {
        return adminCheatingService.getCheatingByStudent(studentId);
    }

    @GetMapping("/department/{dept}")
    public List<Cheating> getByDepartment(@PathVariable String dept) {
        return adminCheatingService.getCheatingByDepartment(dept);
    }
}
