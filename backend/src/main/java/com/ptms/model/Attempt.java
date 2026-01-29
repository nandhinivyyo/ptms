package com.ptms.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "attempts")
@Getter
@Setter
public class Attempt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private User student;

    @ManyToOne
    private Test test;

    private Integer score;

    private Integer cheatingCount;

    private Boolean disqualified;

    private LocalDateTime startTime;
    private LocalDateTime endTime;
}
