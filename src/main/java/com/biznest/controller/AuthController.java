package com.biznest.controller;

import com.biznest.dto.AuthRequest;
import com.biznest.dto.AuthResponse;
import com.biznest.dto.UserDTO;
import com.biznest.model.User;
import com.biznest.repository.UserRepository;
import com.biznest.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = { "http://localhost:3000", "http://localhost:5173" }, allowedHeaders = "*", methods = {
        RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE })
public class AuthController {

    private final UserService userService;
    private final UserRepository userRepository;

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest authRequest) {
        try {
            AuthResponse response = userService.authenticate(
                    authRequest.getEmail(),
                    authRequest.getPassword());
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            throw e; // Let GlobalExceptionHandler handle it
        }
    }

    @PostMapping("/register")
    public ResponseEntity<UserDTO> register(
            @RequestBody UserDTO userDTO) {
        UserDTO registeredUser = userService.register(userDTO);
        return ResponseEntity.ok(registeredUser);
    }

    @GetMapping("/debug/users")
    public ResponseEntity<?> getAllUsersDebug() {
        try {
            List<User> users = userRepository.findAll();
            return ResponseEntity.ok(users);
        } catch (Exception e) {
            return ResponseEntity.ok("Error: " + e.getMessage());
        }
    }

    @GetMapping("/debug/user/{email}")
    public ResponseEntity<?> getUserByEmailDebug(@PathVariable String email) {
        try {
            Optional<User> user = userRepository.findByEmail(email);
            if (user.isPresent()) {
                return ResponseEntity.ok(user.get());
            } else {
                return ResponseEntity.ok("User not found: " + email);
            }
        } catch (Exception e) {
            return ResponseEntity.ok("Error: " + e.getMessage());
        }
    }

    @GetMapping("/validate")
    public ResponseEntity<String> validateToken() {
        return ResponseEntity.ok("Token is valid");
    }
}