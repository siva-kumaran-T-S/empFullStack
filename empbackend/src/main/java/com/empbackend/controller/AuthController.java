package com.empbackend.controller;

import com.empbackend.dto.LoginRequest;
import com.empbackend.repository.EmployeeRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
// This allows your React app on port 3000 to talk to this Java backend
@CrossOrigin(origins = "http://localhost:3000") 
public class AuthController {

    // Use 'final' for best practice in Constructor Injection
    private final EmployeeRepository employeeRepository;

    // Linking the repository so we can talk to MySQL
    public AuthController(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        // FIXED: Changed 'EmployeeRepository' to 'employeeRepository'
        return employeeRepository.findByEmail(loginRequest.getEmail())
            .map(employee -> {
                // Comparing the DTO password with the Database Entity password
                if (employee.getPassword().equals(loginRequest.getPassword())) {
                    return ResponseEntity.ok("Login Successful");
                } else {
                    return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid Password");
                }
            })
            .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found"));
    }
}