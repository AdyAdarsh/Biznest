package com.biznest.config;

import com.biznest.model.*;
import com.biznest.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final BusinessRepository businessRepository;
    private final ManagerAssignmentRepository managerAssignmentRepository;
    private final EmployeeRepository employeeRepository;
    private final FinanceRecordRepository financeRecordRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        seedData();
    }

    private void seedData() {
        // 1. New Main Owner
        User owner = createOrGetUser("Adarsh Malviya", "admin@biznest.com", "OWNER", null);

        // Stop creating default businesses as per request
        // 2. Businesses
        List<String> businessNames = Arrays.asList(
                "BizNest Tech", "BizNest Retail", "BizNest Services", "BizNest Logistics",
                "BizNest Health");

        for (String busName : businessNames) {
            Business business = createOrGetBusiness(busName, owner);

            // 3. Manager (1 per business)
            String managerEmail = "manager." + busName.split(" ")[1].toLowerCase() +
                    "@biznest.com";
            User manager = createOrGetUser(busName + " Manager", managerEmail, "MANAGER",
                    business);
            assignManagerToBusiness(manager, business);

            // 4. Employees (10 per business)
            for (int i = 1; i <= 10; i++) {
                String empEmail = "emp" + i + "." + busName.split(" ")[1].toLowerCase() +
                        "@biznest.com";
                User empUser = createOrGetUser("Employee " + i + " " + busName, empEmail,
                        "EMPLOYEE", business);
                createOrGetEmployee(empUser, business, busName.split(" ")[1] + " Stick",
                        50000 + (i * 1000));

                // Create dummy salary slip for the first employee (the one we log in as)
                if (i == 1) {
                    createSalarySlip(empUser, business);
                }
            }

            // 5. Finance Records
            createSampleFinanceRecords(business);
        }
    }

    private User createOrGetUser(String name, String email, String role, Business business) {
        User user = userRepository.findByEmail(email).orElse(new User());
        user.setName(name);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode("password123"));
        user.setRole(role);
        user.setActive(true);
        user.setApproved(true);
        user.setBusiness(business);
        return userRepository.save(user);
    }

    private Business createOrGetBusiness(String name, User owner) {
        return businessRepository.findAll().stream()
                .filter(b -> b.getBusinessName().equals(name))
                .findFirst()
                .orElseGet(() -> {
                    Business b = new Business();
                    b.setBusinessName(name);
                    b.setBusinessType("GENERIC");
                    b.setDescription(name + " Description");
                    b.setOwner(owner);
                    b.setStatus("ACTIVE");
                    return businessRepository.save(b);
                });
    }

    private void assignManagerToBusiness(User manager, Business business) {
        if (!managerAssignmentRepository.existsByManagerUserIdAndBusinessBusinessId(manager.getUserId(),
                business.getBusinessId())) {
            ManagerAssignment assignment = new ManagerAssignment();
            assignment.setManager(manager);
            assignment.setBusiness(business);
            managerAssignmentRepository.save(assignment);
        }
    }

    private void createOrGetEmployee(User user, Business business, String position, double salary) {
        Employee emp = employeeRepository.findByUserUserId(user.getUserId())
                .stream().findFirst().orElse(new Employee());

        emp.setUser(user);
        emp.setBusiness(business);
        emp.setPosition(position);
        emp.setSalary(salary);
        if (emp.getHireDate() == null) {
            emp.setHireDate(LocalDate.now());
        }
        emp.setStatus("ACTIVE");
        employeeRepository.save(emp);
    }

    private void createSampleFinanceRecords(Business business) {
        // Method kept for future use if needed, but not called currently
        if (financeRecordRepository.findByBusinessBusinessId(business.getBusinessId()).isEmpty()) {
            FinanceRecord income = new FinanceRecord();
            income.setType("INCOME");
            income.setAmount(100000);
            income.setCategory("Sales");
            income.setDescription("Initial Revenue");
            income.setTransactionDate(LocalDate.now().minusDays(1));
            income.setBusiness(business);
            financeRecordRepository.save(income);

            FinanceRecord expense = new FinanceRecord();
            expense.setType("EXPENSE");
            expense.setAmount(25000);
            expense.setCategory("Operations");
            expense.setDescription("Initial Setup");
            expense.setTransactionDate(LocalDate.now().minusDays(2));
            expense.setBusiness(business);
            financeRecordRepository.save(expense);
        }

    }

    private void createSalarySlip(User user, Business business) {
        // Check if any salary record exists for this user to avoid duplicates on
        // restart
        boolean exists = financeRecordRepository.findByBusinessBusinessId(business.getBusinessId()).stream()
                .anyMatch(r -> r.getRelatedUser() != null &&
                        r.getRelatedUser().getUserId().equals(user.getUserId()) &&
                        "SALARY".equals(r.getCategory()));

        if (!exists) {
            FinanceRecord salary = new FinanceRecord();
            salary.setType("EXPENSE");
            salary.setAmount(50000.00);
            salary.setCategory("SALARY");
            salary.setDescription("Monthly Salary - Jan 2026");
            salary.setTransactionDate(LocalDate.now().minusDays(5));
            salary.setBusiness(business);
            salary.setRelatedUser(user);
            financeRecordRepository.save(salary);
        }
    }
}
