
package com.jobconnect.controller;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.jobconnect.dto.RegisterRequest;
import com.jobconnect.dto.LoginRequest;
import com.jobconnect.dto.LoginResponse;
import com.jobconnect.service.UserService;
import com.jobconnect.service.LoginService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;
    private final LoginService loginService;

    public AuthController(
            UserService userService,
            LoginService loginService) {

        this.userService = userService;
        this.loginService = loginService;
    }

    @PostMapping("/register")
    public String registerUser(@RequestBody RegisterRequest request) {
        return userService.registerUser(request);
    }

    @PostMapping("/login")
    public LoginResponse loginUser(@RequestBody LoginRequest request) {
        return loginService.loginUser(request);
    }

    @GetMapping("/test")
    public String testAuthentication() {
        return "JWT Authentication Successful!";
    }
}
