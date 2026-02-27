package com.biznest.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Entity
@Table(name = "employees")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long employeeId;
    
    @Column(nullable = false)
    private String position;
    
    @Column(nullable = false)
    private double salary;
    
    private LocalDate hireDate;
    
    @Column(nullable = false)
    private String status = "ACTIVE"; // ACTIVE, INACTIVE
    
    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    
    @ManyToOne
    @JoinColumn(name = "business_id", nullable = false)
    private Business business;
}