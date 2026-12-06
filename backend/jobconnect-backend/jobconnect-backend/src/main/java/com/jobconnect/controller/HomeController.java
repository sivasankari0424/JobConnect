package com.jobconnect.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {
	 @GetMapping("/api/health")
	    public String checkHealth() {
	        return "JobConnect Backend is Running Successfully!";
	    }

}
