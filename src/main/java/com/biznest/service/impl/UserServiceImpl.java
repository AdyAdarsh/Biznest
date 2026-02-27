package com.biznest.service.impl;

import com.biznest.dto.AuthResponse;
import com.biznest.dto.UserDTO;
import com.biznest.exception.BusinessException;
import com.biznest.exception.ResourceNotFoundException;
import com.biznest.model.User;
import com.biznest.model.Business;
import com.biznest.repository.BusinessRepository;
import com.biznest.repository.UserRepository;
import com.biznest.security.JwtUtil;
import com.biznest.service.UserService;
import com.biznest.model.ManagerAssignment;
import com.biznest.repository.ManagerAssignmentRepository;
import com.biznest.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;

import org.springframework.lang.NonNull;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final BusinessRepository businessRepository;
    private final ManagerAssignmentRepository managerAssignmentRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final EmployeeRepository employeeRepository;
    private final JwtUtil jwtUtil;

    @Override
    public AuthResponse authenticate(String email, String password) {
        Authentication authentication;
        try {
            authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(email, password));
        } catch (BadCredentialsException e) {
            throw new BusinessException("Invalid email or password");
        }

        SecurityContextHolder.getContext().setAuthentication(authentication);
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));

        if (!user.isActive()) {
            throw new BusinessException("User account is deactivated");
        }

        String token = jwtUtil.generateToken(email, user.getRole());

        return new AuthResponse(
                token,
                user.getUserId(),
                user.getName(),
                user.getEmail(),
                user.getRole());
    }

    @Override
    public UserDTO register(UserDTO userDTO) {
        if (userRepository.existsByEmail(userDTO.getEmail())) {
            throw new BusinessException("Email already exists");
        }

        User user = new User();
        user.setName(userDTO.getName());
        user.setEmail(userDTO.getEmail());
        user.setPassword(passwordEncoder.encode(userDTO.getPassword()));
        user.setRole(userDTO.getRole());
        user.setActive(true);
        // Auto-approve ALL users so they can login immediately (Requirement change)
        user.setApproved(true);
        /*
         * if ("OWNER".equals(userDTO.getRole())) {
         * user.setApproved(true);
         * } else {
         * user.setApproved(false); // Employees/Managers need approval
         * }
         */

        User savedUser = userRepository.save(user);
        return convertToDTO(savedUser);
    }

    @Override
    @Transactional(readOnly = true)
    public List<UserDTO> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public UserDTO getUserById(@NonNull Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id));
        return convertToDTO(user);
    }

    @Override
    public UserDTO updateUser(@NonNull Long id, UserDTO userDTO) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id));

        // Check if email is being changed and if it already exists
        if (!user.getEmail().equals(userDTO.getEmail()) &&
                userRepository.existsByEmail(userDTO.getEmail())) {
            throw new BusinessException("Email already exists");
        }

        user.setName(userDTO.getName());
        user.setEmail(userDTO.getEmail());
        user.setRole(userDTO.getRole());
        user.setActive(userDTO.isActive());
        user.setApproved(userDTO.isApproved());

        User updatedUser = userRepository.save(user);
        return convertToDTO(updatedUser);
    }

    @Override
    public void deleteUser(@NonNull Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id));
        user.setActive(false);
        userRepository.save(user);
    }

    @Override
    @Transactional(readOnly = true)
    public List<UserDTO> getUsersByRole(String role) {
        if (!role.matches("OWNER|MANAGER|EMPLOYEE")) {
            throw new BusinessException("Invalid role. Must be OWNER, MANAGER, or EMPLOYEE");
        }

        return userRepository.findAll().stream()
                .filter(user -> user.getRole().equals(role))
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public void approveUser(@NonNull Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id));
        user.setApproved(true);
        userRepository.save(user);
    }

    @Override
    public void assignUserToBusiness(@NonNull Long userId, @NonNull Long businessId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        Business business = businessRepository.findById(businessId)
                .orElseThrow(() -> new ResourceNotFoundException("Business", "id", businessId));

        if ("MANAGER".equals(user.getRole())) {
            // Check if this business is already assigned to another manager
            if (userRepository.existsByBusiness_BusinessIdAndRoleAndUserIdNot(businessId, "MANAGER", userId)) {
                throw new BusinessException("This business is already assigned to another manager.");
            }

            ManagerAssignment assignment = managerAssignmentRepository
                    .findFirstByManagerUserId(user.getUserId())
                    .orElse(new ManagerAssignment());

            assignment.setManager(user);
            assignment.setBusiness(business);
            managerAssignmentRepository.save(assignment);
        } else if ("EMPLOYEE".equals(user.getRole())) {
            // Ensure Employee entity exists
            com.biznest.model.Employee employee = employeeRepository.findByUserUserId(userId)
                    .orElse(new com.biznest.model.Employee());

            if (employee.getEmployeeId() == null) {
                // New employee record
                employee.setUser(user);
                employee.setPosition("Staff"); // Default position
                employee.setSalary(0.0); // Default salary
                employee.setHireDate(java.time.LocalDate.now());
                employee.setStatus("ACTIVE");
            }

            employee.setBusiness(business);
            employeeRepository.save(employee);
        }

        user.setBusiness(business);
        userRepository.save(user);
    }

    private UserDTO convertToDTO(User user) {
        UserDTO dto = new UserDTO();
        dto.setUserId(user.getUserId());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setRole(user.getRole());
        dto.setActive(user.isActive());
        dto.setApproved(user.isApproved());

        if (user.getBusiness() != null) {
            dto.setBusinessId(user.getBusiness().getBusinessId());
            dto.setBusinessName(user.getBusiness().getBusinessName());
        }

        return dto;
    }
}