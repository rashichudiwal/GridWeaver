package com.gridweaver.user.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.gridweaver.security.JwtService;
import com.gridweaver.user.model.AppUser;
import com.gridweaver.user.repository.AppUserRepository;

@Service
public class AuthService {

    private final AppUserRepository appUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            AppUserRepository appUserRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.appUserRepository = appUserRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public AppUser login(String email, String password) {

        System.out.println("LOGIN DEBUG: Checking email");

        AppUser user = appUserRepository.findByEmail(email)
                .orElseThrow(() -> {
                    System.out.println("LOGIN DEBUG: Email not found");
                    return new RuntimeException("Invalid email or password");
                });

        System.out.println("LOGIN DEBUG: Email found");

        if (!passwordEncoder.matches(password, user.getPassword())) {
            System.out.println("LOGIN DEBUG: Password does not match");
            throw new RuntimeException("Invalid email or password");
        }

        System.out.println("LOGIN DEBUG: Password matched");

        return user;
    }

    public String generateToken(AppUser user) {
        return jwtService.generateToken(
                user.getEmail(),
                user.getRole()
        );
    }
}