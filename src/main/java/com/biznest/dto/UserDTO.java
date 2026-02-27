package com.biznest.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserDTO {

    private Long userId; // no validation required, system generated

    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Email should be valid")
    private String email;

    private String password;
    @NotBlank(message = "Role is required")
    @Pattern(regexp = "^(OWNER|MANAGER|EMPLOYEE)$", message = "Role must be OWNER, MANAGER, or EMPLOYEE")
    private String role;

    private boolean active = true;

    private boolean approved;

    private Long businessId;
    private String businessName;
}
