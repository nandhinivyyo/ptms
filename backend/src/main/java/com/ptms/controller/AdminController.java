
package com.ptms.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ptms.model.User;
import com.ptms.service.AdminService;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private AdminService adminService;

    @PostMapping("/create")
    public ResponseEntity<User> createAdmin(@RequestBody User admin) {
        return ResponseEntity.ok(adminService.createAdmin(admin));
    }

    @PostMapping("/create-student")
    public ResponseEntity<User> createStudent(@RequestBody User student) {
        return ResponseEntity.ok(adminService.createStudent(student));
    }

}
