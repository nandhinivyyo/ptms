package com.ptms.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ptms.dto.DepartmentAnalyticsDTO;
import com.ptms.repository.AttemptRepository;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {

    @Autowired
    private AttemptRepository attemptRepository;

    public List<DepartmentAnalyticsDTO> getDepartmentAnalytics(Long testId) {

        List<Object[]> results =
                attemptRepository.getDepartmentAnalytics(testId);

        return results.stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    private DepartmentAnalyticsDTO mapToDTO(Object[] row) {

        DepartmentAnalyticsDTO dto = new DepartmentAnalyticsDTO();

        dto.setDepartment((String) row[0]);
        dto.setTotalStudents((Long) row[1]);
        dto.setAverageScore((Double) row[2]);
        dto.setHighestScore((Integer) row[3]);
        dto.setLowestScore((Integer) row[4]);

        return dto;
    }
}
