package com.ptms.dto;

import lombok.Getter;
import lombok.Setter;

import java.util.Map;

@Getter
@Setter
public class AnswerSubmissionDTO {

    private Long studentId;
    private Long testId;

    // questionId -> selected option (A/B/C/D)
    private Map<Long, String> answers;
}
