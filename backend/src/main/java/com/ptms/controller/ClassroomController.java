package com.ptms.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.ptms.model.Classroom;
import com.ptms.service.ClassroomService;

@RestController
@RequestMapping("/api/admin/classroom")
public class ClassroomController {

    @Autowired
    private ClassroomService classroomService;

    // CREATE CLASSROOM
    @PostMapping
    public ResponseEntity<Classroom> createClassroom(@RequestBody Classroom classroom) {
        return ResponseEntity.ok(classroomService.createClassroom(classroom));
    }

    // LIST CLASSROOMS
    @GetMapping
    public ResponseEntity<List<Classroom>> getAllClassrooms() {
        return ResponseEntity.ok(classroomService.getAllClassrooms());
    }
}
