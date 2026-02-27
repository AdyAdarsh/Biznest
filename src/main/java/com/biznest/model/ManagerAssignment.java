package com.biznest.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "manager_assignments")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ManagerAssignment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long assignmentId;
    
    private LocalDateTime assignedAt;
    
    @ManyToOne
    @JoinColumn(name = "manager_id", nullable = false)
    private User manager;
    
    @ManyToOne
    @JoinColumn(name = "business_id", nullable = false)
    private Business business;
    
    @PrePersist
    protected void onCreate() {
        assignedAt = LocalDateTime.now();
    }
}