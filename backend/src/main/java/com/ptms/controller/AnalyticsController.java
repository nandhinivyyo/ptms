package com.ptms.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.ptms.dto.DepartmentAnalyticsDTO;
import com.ptms.service.AnalyticsService;

import java.util.List;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    @Autowired
    private AnalyticsService analyticsService;

    @GetMapping("/test/{testId}/department")
    public ResponseEntity<List<DepartmentAnalyticsDTO>> getDepartmentAnalytics(
            @PathVariable Long testId) {

        return ResponseEntity.ok(
                analyticsService.getDepartmentAnalytics(testId)
        );
    }
}
