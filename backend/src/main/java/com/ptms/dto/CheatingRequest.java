package com.ptms.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CheatingRequest {
    private Long studentId;
    private Long testId;
    private String violationType;
}
