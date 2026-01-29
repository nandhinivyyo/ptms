package com.ptms.controller;

import com.ptms.dto.LoginRequestDTO;
import com.ptms.model.User;
import com.ptms.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<User> login(@RequestBody LoginRequestDTO dto) {
        return ResponseEntity.ok(
                authService.login(dto.getEmail(), dto.getPassword())
        );
    }

    
}
