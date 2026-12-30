package com.gridweaver.user.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.gridweaver.user.model.AppUser;
import com.gridweaver.user.repository.AppUserRepository;

@Component
public class UserDataInitializer implements CommandLineRunner {

    private final AppUserRepository appUserRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${GRIDWEAVER_ADMIN_NAME:}")
    private String adminName;

    @Value("${GRIDWEAVER_ADMIN_EMAIL:}")
    private String adminEmail;

    @Value("${GRIDWEAVER_ADMIN_PASSWORD:}")
    private String adminPassword;

    @Value("${GRIDWEAVER_OPERATOR_NAME:}")
    private String operatorName;

    @Value("${GRIDWEAVER_OPERATOR_EMAIL:}")
    private String operatorEmail;

    @Value("${GRIDWEAVER_OPERATOR_PASSWORD:}")
    private String operatorPassword;

    public UserDataInitializer(
            AppUserRepository appUserRepository,
            PasswordEncoder passwordEncoder) {

        this.appUserRepository = appUserRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {

        if (adminEmail.isBlank() || adminPassword.isBlank()
                || operatorEmail.isBlank() || operatorPassword.isBlank()) {

            System.out.println(
                    "Initial users not created: bootstrap environment variables are missing."
            );
            return;
        }

        createUserIfMissing(
                adminName, adminEmail, adminPassword, "ADMIN"
        );

        createUserIfMissing(
                operatorName, operatorEmail, operatorPassword, "OPERATOR"
        );
    }

    private void createUserIfMissing(
            String name,
            String email,
            String password,
            String role) {

        if (appUserRepository.existsByEmail(email)) {
            System.out.println(role + " user already exists.");
            return;
        }

        AppUser user = new AppUser();
        user.setName(name);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));
        user.setRole(role);

        appUserRepository.save(user);

        System.out.println(role + " user created successfully.");
    }
}
