package com.biznest.repository;

import com.biznest.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    List<Employee> findByBusinessBusinessId(Long businessId);
    Optional<Employee> findByUserUserId(Long userId);
    List<Employee> findByUserRole(String role);
    long countByBusinessBusinessId(Long businessId);
}