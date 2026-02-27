package com.biznest.service.impl;

import com.biznest.dto.EmployeeDTO;
import com.biznest.exception.BusinessException;
import com.biznest.exception.ResourceNotFoundException;
import com.biznest.model.Business;
import com.biznest.model.Employee;
import com.biznest.model.User;
import com.biznest.repository.BusinessRepository;
import com.biznest.repository.EmployeeRepository;
import com.biznest.repository.UserRepository;
import com.biznest.service.EmployeeService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.temporal.WeekFields;
import java.util.List;
import java.util.Locale;
import java.util.stream.Collectors;
import com.biznest.dto.ScheduleDTO;

@Service
@RequiredArgsConstructor
@Transactional
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final UserRepository userRepository;
    private final BusinessRepository businessRepository;
    private final com.biznest.repository.ManagerAssignmentRepository managerAssignmentRepository;

    @Override
    public EmployeeDTO createEmployee(EmployeeDTO employeeDTO) {
        User user = userRepository.findById(employeeDTO.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", employeeDTO.getUserId()));

        if (!user.getRole().equals("EMPLOYEE")) {
            throw new BusinessException("User must have EMPLOYEE role");
        }

        Business business = businessRepository.findById(employeeDTO.getBusinessId())
                .orElseThrow(() -> new ResourceNotFoundException("Business", "id", employeeDTO.getBusinessId()));

        // Check if user is already assigned to this business
        boolean alreadyAssigned = employeeRepository.findByBusinessBusinessId(business.getBusinessId())
                .stream()
                .anyMatch(emp -> emp.getUser().getUserId().equals(user.getUserId()));

        if (alreadyAssigned) {
            throw new BusinessException("User is already assigned to this business");
        }

        Employee employee = new Employee();
        employee.setPosition(employeeDTO.getPosition());
        employee.setSalary(employeeDTO.getSalary());
        employee.setHireDate(employeeDTO.getHireDate() != null ? employeeDTO.getHireDate() : LocalDate.now());
        employee.setStatus(employeeDTO.getStatus() != null ? employeeDTO.getStatus() : "ACTIVE");
        employee.setUser(user);
        employee.setBusiness(business);

        Employee savedEmployee = employeeRepository.save(employee);
        return convertToDTO(savedEmployee);
    }

    @Override
    public EmployeeDTO updateEmployee(Long id, EmployeeDTO employeeDTO) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", id));

        employee.setPosition(employeeDTO.getPosition());
        employee.setSalary(employeeDTO.getSalary());
        employee.setStatus(employeeDTO.getStatus());

        Employee updatedEmployee = employeeRepository.save(employee);
        return convertToDTO(updatedEmployee);
    }

    @Override
    public void deleteEmployee(Long id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", id));

        if (employee.getStatus().equals("INACTIVE")) {
            throw new BusinessException("Employee is already inactive");
        }

        employee.setStatus("INACTIVE");
        employeeRepository.save(employee);
    }

    @Override
    @Transactional(readOnly = true)
    public EmployeeDTO getEmployeeById(Long id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", id));

        if (employee.getStatus().equals("INACTIVE")) {
            throw new BusinessException("Employee is inactive");
        }

        return convertToDTO(employee);
    }

    @Override
    @Transactional(readOnly = true)
    public List<EmployeeDTO> getEmployeesByBusiness(Long businessId) {
        Business business = businessRepository.findById(businessId)
                .orElseThrow(() -> new ResourceNotFoundException("Business", "id", businessId));

        return employeeRepository.findByBusinessBusinessId(businessId).stream()
                .filter(employee -> employee.getStatus().equals("ACTIVE"))
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public long countEmployeesByBusiness(Long businessId) {
        Business business = businessRepository.findById(businessId)
                .orElseThrow(() -> new ResourceNotFoundException("Business", "id", businessId));

        return employeeRepository.countByBusinessBusinessId(businessId);
    }

    @Override
    @Transactional(readOnly = true)
    public List<EmployeeDTO> getEmployeesForManager(String managerEmail) {
        User manager = userRepository.findByEmail(managerEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", managerEmail));

        // Try to find assignment first
        Long businessId;

        var assignmentOpt = managerAssignmentRepository.findFirstByManagerUserId(manager.getUserId());

        if (assignmentOpt.isPresent()) {
            businessId = assignmentOpt.get().getBusiness().getBusinessId();
        } else if (manager.getBusiness() != null) {
            // Fallback to direct business relationship
            businessId = manager.getBusiness().getBusinessId();
        } else {
            throw new BusinessException("User is not assigned to any business");
        }

        return getEmployeesByBusiness(businessId);
    }

    @Override
    @Transactional(readOnly = true)
    public EmployeeDTO getEmployeeByEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));

        Employee employee = employeeRepository.findByUserUserId(user.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "userId", user.getUserId()));

        return convertToDTO(employee);
    }

    @Override
    public ScheduleDTO getEmployeeSchedule(String email) {
        // Ensure employee exists
        getEmployeeByEmail(email);

        int currentWeek = LocalDate.now().get(WeekFields.of(Locale.getDefault()).weekOfWeekBasedYear());
        boolean isEvenWeek = currentWeek % 2 == 0;

        ScheduleDTO schedule = new ScheduleDTO();
        schedule.setWeekNumber(currentWeek);

        if (isEvenWeek) {
            schedule.setShiftType("Day Shift");
            schedule.setStartTime(LocalTime.of(6, 0));
            schedule.setEndTime(LocalTime.of(16, 0));
            schedule.setDescription("Standard Day Shift (6 AM - 4 PM)");
        } else {
            schedule.setShiftType("Night Shift");
            schedule.setStartTime(LocalTime.of(16, 0));
            schedule.setEndTime(LocalTime.of(6, 0));
            schedule.setDescription("Standard Night Shift (4 PM - 6 AM)");
        }

        return schedule;
    }

    private EmployeeDTO convertToDTO(Employee employee) {
        return new EmployeeDTO(
                employee.getEmployeeId(),
                employee.getPosition(),
                employee.getSalary(),
                employee.getHireDate(),
                employee.getStatus(),
                employee.getUser().getUserId(),
                employee.getUser().getName(),
                employee.getUser().getEmail(),
                employee.getBusiness().getBusinessId(),
                employee.getBusiness().getBusinessName());
    }
}