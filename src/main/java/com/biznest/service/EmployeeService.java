package com.biznest.service;

import com.biznest.dto.EmployeeDTO;
import java.util.List;

public interface EmployeeService {
    EmployeeDTO createEmployee(EmployeeDTO employeeDTO);

    EmployeeDTO updateEmployee(Long id, EmployeeDTO employeeDTO);

    void deleteEmployee(Long id);

    EmployeeDTO getEmployeeById(Long id);

    List<EmployeeDTO> getEmployeesByBusiness(Long businessId);

    long countEmployeesByBusiness(Long businessId);

    List<EmployeeDTO> getEmployeesForManager(String managerEmail);

    EmployeeDTO getEmployeeByEmail(String email);

    com.biznest.dto.ScheduleDTO getEmployeeSchedule(String email);
}