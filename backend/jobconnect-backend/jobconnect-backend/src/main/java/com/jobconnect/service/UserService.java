
package com.jobconnect.service;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.jobconnect.dto.RegisterRequest;
import com.jobconnect.entity.User;
import com.jobconnect.repository.UserRepository;
import com.jobconnect.exception.EmailAlreadyExistsException;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public String registerUser(RegisterRequest request) {

        // 1. Check whether email already exists
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new EmailAlreadyExistsException(
                    "Email already registered!"
            );
        }

        // 2. Create a new User object
        User user = new User();

        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());

        // 3. Encrypt the password using BCrypt
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        user.setRole(request.getRole());

        // 4. Save user into MySQL
        userRepository.save(user);

        return "User registered successfully!";
    }
}

