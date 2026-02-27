package com.biznest.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeDTO {
    private Long employeeId;
    
    @NotBlank(message = "Position is required")
    private String position;
    
    @Min(value = 0, message = "Salary must be positive")
    private double salary;
    
    private LocalDate hireDate;
    
    @Pattern(regexp = "^(ACTIVE|INACTIVE)$", 
             message = "Status must be ACTIVE or INACTIVE")
    private String status = "ACTIVE";
    
    private Long userId; // Removed @NotBlank
    
    private String userName;
    private String userEmail;
    
    private Long businessId; // Removed @NotBlank
    
    private String businessName;
}