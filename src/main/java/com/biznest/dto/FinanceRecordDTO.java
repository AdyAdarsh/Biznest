package com.biznest.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;
import java.time.LocalDateTime;
import com.fasterxml.jackson.annotation.JsonFormat;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class FinanceRecordDTO {
    private Long recordId;

    @NotBlank(message = "Type is required")
    @Pattern(regexp = "^(INCOME|EXPENSE)$", message = "Type must be INCOME or EXPENSE")
    private String type;

    @Min(value = 0, message = "Amount must be positive")
    private double amount;

    @NotBlank(message = "Category is required")
    private String category;

    private String description;

    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate transactionDate;

    private LocalDateTime createdAt;

    private Long businessId;

    private String businessName;

    private Long relatedUserId; // For checking/setting employee related to expenses
}