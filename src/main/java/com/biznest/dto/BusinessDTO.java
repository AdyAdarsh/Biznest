package com.biznest.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BusinessDTO {
    
    private Long businessId;
    
    @NotBlank(message = "Business name is required")
    private String businessName;
    
    @NotBlank(message = "Business type is required")
    private String businessType;
    
    private String description;
    
    @Pattern(regexp = "^(ACTIVE|INACTIVE)$", 
             message = "Status must be ACTIVE or INACTIVE")
    private String status = "ACTIVE";
    
    private LocalDateTime createdAt;
    
    @NotNull(message = "Owner ID is required")
    private Long ownerId;
    
    private String ownerName;
}