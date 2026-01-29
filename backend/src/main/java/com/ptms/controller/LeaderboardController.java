package com.ptms.controller;

import com.ptms.dto.LeaderboardDTO;
import com.ptms.service.ExcelExportService;
import com.ptms.service.LeaderboardService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaderboard")
public class LeaderboardController {

    @Autowired
    private LeaderboardService leaderboardService;

    // ✅ Excel service (CORRECT)
    @Autowired
    private ExcelExportService excelExportService;

    // 🏆 NORMAL LEADERBOARD
    @GetMapping("/test/{testId}")
    public ResponseEntity<List<LeaderboardDTO>> getLeaderboard(
            @PathVariable Long testId) {

        return ResponseEntity.ok(
                leaderboardService.getLeaderboardForTest(testId)
        );
    }

    // 📥 EXCEL EXPORT
    @GetMapping("/test/{testId}/export")
    public ResponseEntity<byte[]> exportLeaderboard(
            @PathVariable Long testId) {

        List<LeaderboardDTO> leaderboard =
                leaderboardService.getLeaderboardForTest(testId);

        byte[] excel =
                excelExportService.exportLeaderboard(leaderboard);

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=Leaderboard_Test_" + testId + ".xlsx"
                )
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .body(excel);
    }
}
