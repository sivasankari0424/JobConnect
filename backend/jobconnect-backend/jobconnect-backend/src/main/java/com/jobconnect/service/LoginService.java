
package com.jobconnect.service;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.jobconnect.dto.LoginRequest;
import com.jobconnect.dto.LoginResponse;
import com.jobconnect.entity.User;
import com.jobconnect.repository.UserRepository;
import com.jobconnect.exception.InvalidCredentialsException;

@Service
public class LoginService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    // Constructor Injection
    public LoginService(UserRepository userRepository,
                        PasswordEncoder passwordEncoder,
                        JwtService jwtService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    // Login user
    public LoginResponse loginUser(LoginRequest request) {

        // 1. Find user by email
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new InvalidCredentialsException(
                                "Invalid email or password!"
                        )
                );

        // 2. Verify password
        boolean passwordMatches = passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()
        );

        if (!passwordMatches) {
            throw new InvalidCredentialsException(
                    "Invalid email or password!"
            );
        }

        // 3. Generate JWT token
        String token = jwtService.generateToken(user.getEmail());

        // 4. Return login response
        return new LoginResponse(
                "Login successful!",
                token,
                user.getUserId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole().toString()
        );
    }
}

