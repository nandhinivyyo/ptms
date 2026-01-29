package com.ptms.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class StudentQuestionDTO {

    private Long id;
    private String questionText;

    private String optionA;
    private String optionB;
    private String optionC;
    private String optionD;
}
