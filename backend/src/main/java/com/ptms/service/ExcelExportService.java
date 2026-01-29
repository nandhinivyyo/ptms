package com.ptms.service;

import com.ptms.dto.LeaderboardDTO;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.util.List;

@Service
public class ExcelExportService {

    // 🏆 LEADERBOARD EXCEL
    public byte[] exportLeaderboard(List<LeaderboardDTO> leaderboard) {

        try (Workbook workbook = new XSSFWorkbook()) {

            Sheet sheet = workbook.createSheet("Leaderboard");

            // Header row
            Row header = sheet.createRow(0);
            header.createCell(0).setCellValue("Student ID");
            header.createCell(1).setCellValue("Student Name");
            header.createCell(2).setCellValue("Department");
            header.createCell(3).setCellValue("Year");
            header.createCell(4).setCellValue("Score");
            header.createCell(5).setCellValue("Cheating Count");
            header.createCell(6).setCellValue("Disqualified");

            int rowNum = 1;
            for (LeaderboardDTO dto : leaderboard) {
                Row row = sheet.createRow(rowNum++);
                row.createCell(0).setCellValue(dto.getStudentId());
                row.createCell(1).setCellValue(dto.getStudentName());
                row.createCell(2).setCellValue(dto.getDepartment());
                row.createCell(3).setCellValue(dto.getYear());
                row.createCell(4).setCellValue(dto.getScore());
                row.createCell(5).setCellValue(dto.getCheatingCount());
            }

            ByteArrayOutputStream out = new ByteArrayOutputStream();
            workbook.write(out);
            return out.toByteArray();

        } catch (Exception e) {
            throw new RuntimeException("Failed to export leaderboard", e);
        }
    }
}
