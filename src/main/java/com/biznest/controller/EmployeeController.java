package com.biznest.controller;

import com.biznest.dto.EmployeeDTO;
import com.biznest.service.EmployeeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/employees")
@RequiredArgsConstructor
public class EmployeeController {

    private final EmployeeService employeeService;

    public ResponseEntity<EmployeeDTO> createEmployee(@RequestBody EmployeeDTO employeeDTO) {
        EmployeeDTO created = employeeService.createEmployee(employeeDTO);
        return ResponseEntity.ok(created);
    }

    @GetMapping("/my-business")
    @PreAuthorize("hasRole('MANAGER')")
    public ResponseEntity<List<EmployeeDTO>> getMyEmployees(java.security.Principal principal) {
        List<EmployeeDTO> employees = employeeService.getEmployeesForManager(principal.getName());
        return ResponseEntity.ok(employees);
    }

    @GetMapping("/me")
    @PreAuthorize("hasRole('EMPLOYEE')")
    public ResponseEntity<EmployeeDTO> getMyEmployeeProfile(java.security.Principal principal) {
        EmployeeDTO employee = employeeService.getEmployeeByEmail(principal.getName());
        return ResponseEntity.ok(employee);
    }

    @GetMapping("/me/schedule")
    @PreAuthorize("hasRole('EMPLOYEE')")
    public ResponseEntity<com.biznest.dto.ScheduleDTO> getMySchedule(java.security.Principal principal) {
        com.biznest.dto.ScheduleDTO schedule = employeeService.getEmployeeSchedule(principal.getName());
        return ResponseEntity.ok(schedule);
    }

    @GetMapping("/business/{businessId}")
    @PreAuthorize("hasAnyRole('OWNER', 'MANAGER')")
    public ResponseEntity<List<EmployeeDTO>> getEmployeesByBusiness(@PathVariable Long businessId) {
        List<EmployeeDTO> employees = employeeService.getEmployeesByBusiness(businessId);
        return ResponseEntity.ok(employees);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('OWNER', 'MANAGER')")
    public ResponseEntity<EmployeeDTO> getEmployeeById(@PathVariable Long id) {
        EmployeeDTO employee = employeeService.getEmployeeById(id);
        return ResponseEntity.ok(employee);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('OWNER', 'MANAGER')")
    public ResponseEntity<EmployeeDTO> updateEmployee(
            @PathVariable Long id,
            @RequestBody EmployeeDTO employeeDTO) {
        EmployeeDTO updated = employeeService.updateEmployee(id, employeeDTO);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('OWNER', 'MANAGER')")
    public ResponseEntity<Void> deleteEmployee(@PathVariable Long id) {
        employeeService.deleteEmployee(id);
        return ResponseEntity.ok().build();
    }
}