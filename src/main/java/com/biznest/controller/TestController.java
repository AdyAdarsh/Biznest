package com.biznest.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.biznest.repository.UserRepository;

@RestController
@RequestMapping("/api/test")
public class TestController {

    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private UserRepository userRepository;

    @GetMapping("/encode")
    public String encodePassword(@RequestParam String password) {
        return passwordEncoder.encode(password);
    }

    @GetMapping("/verify")
    public boolean verifyPassword(@RequestParam String raw, @RequestParam String encoded) {
        return passwordEncoder.matches(raw, encoded);
    }
    
    @GetMapping("/users")
    public Object getAllUsers() {
        return userRepository.findAll();
    }
    
    @GetMapping("/count")
    public long getUserCount() {
        return userRepository.count();
    }
}