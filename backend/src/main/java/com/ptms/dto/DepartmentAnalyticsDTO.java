package com.ptms.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DepartmentAnalyticsDTO {

    private String department;

    private Long totalStudents;
    private Double averageScore;
    private Integer highestScore;
    private Integer lowestScore;
}
