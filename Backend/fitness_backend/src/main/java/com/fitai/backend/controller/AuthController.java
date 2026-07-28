package com.fitai.backend.controller;

import com.fitai.backend.dto.LoginResponse;
import com.fitai.backend.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    private static final String KEY_EMAIL = "email";
    private static final String KEY_PASSWORD = "password";

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> request) {
        String email = request.get(KEY_EMAIL);
        String password = request.get(KEY_PASSWORD);

        if (email == null || email.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Email is required"));
        }

        LoginResponse response = authService.authenticate(email, password);
        return ResponseEntity.ok(response);
    }
}
