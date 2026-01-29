package com.ptms.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class LeaderboardDTO {

    private Long studentId;
    private String studentName;
    private String department;
    private Integer year;
    private Integer score;
    private Integer cheatingCount;
    private Boolean disqualified;
}
