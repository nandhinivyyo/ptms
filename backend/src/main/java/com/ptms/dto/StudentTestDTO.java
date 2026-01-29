package com.ptms.dto;

import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class StudentTestDTO {

    private Long testId;
    private String title;
    private Integer duration;

    private List<StudentQuestionDTO> questions;
}
