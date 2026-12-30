package com.gridweaver.user.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.gridweaver.user.dto.LoginRequest;
import com.gridweaver.user.dto.LoginResponse;
import com.gridweaver.user.model.AppUser;
import com.gridweaver.user.service.AuthService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @RequestBody LoginRequest request) {

        AppUser user = authService.login(
                request.getEmail(),
                request.getPassword()
        );

        String token = authService.generateToken(user);

        LoginResponse response = new LoginResponse(
                user.getName(),
                user.getEmail(),
                user.getRole(),
                token
        );

        return ResponseEntity.ok(response);
    }
}