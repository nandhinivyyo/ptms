package com.ptms.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class TestDTO {

    private String title;
    private Integer duration;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private Long classroomId;
}
