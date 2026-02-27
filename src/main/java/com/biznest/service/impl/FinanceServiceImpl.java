package com.biznest.service.impl;

import com.biznest.dto.FinanceRecordDTO;
import com.biznest.exception.BusinessException;
import com.biznest.exception.ResourceNotFoundException;
import com.biznest.model.Business;
import com.biznest.model.FinanceRecord;
import com.biznest.repository.BusinessRepository;
import com.biznest.repository.BusinessRepository;
import com.biznest.repository.FinanceRecordRepository;
import com.biznest.repository.ManagerAssignmentRepository;
import com.biznest.repository.UserRepository;
import com.biznest.service.FinanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class FinanceServiceImpl implements FinanceService {

    private final FinanceRecordRepository financeRecordRepository;
    private final BusinessRepository businessRepository;
    private final UserRepository userRepository;

    @Override
    public FinanceRecordDTO createFinanceRecord(FinanceRecordDTO financeRecordDTO) {
        Business business = businessRepository.findById(financeRecordDTO.getBusinessId())
                .orElseThrow(() -> new ResourceNotFoundException("Business", "id", financeRecordDTO.getBusinessId()));

        if (!business.getStatus().equals("ACTIVE")) {
            throw new BusinessException("Cannot add finance records to inactive business");
        }

        String type = financeRecordDTO.getType().toUpperCase();
        if (!type.equals("INCOME") && !type.equals("EXPENSE")) {
            throw new BusinessException("Type must be either INCOME or EXPENSE");
        }

        if (financeRecordDTO.getAmount() <= 0) {
            throw new BusinessException("Amount must be greater than 0");
        }

        FinanceRecord record = new FinanceRecord();
        record.setType(type);
        record.setAmount(financeRecordDTO.getAmount());
        record.setCategory(financeRecordDTO.getCategory());
        record.setDescription(financeRecordDTO.getDescription());
        record.setTransactionDate(financeRecordDTO.getTransactionDate() != null
                ? financeRecordDTO.getTransactionDate()
                : LocalDate.now());
        record.setBusiness(business);

        if (financeRecordDTO.getRelatedUserId() != null) {
            com.biznest.model.User relatedUser = userRepository.findById(financeRecordDTO.getRelatedUserId())
                    .orElseThrow(
                            () -> new ResourceNotFoundException("User", "id", financeRecordDTO.getRelatedUserId()));
            record.setRelatedUser(relatedUser);
        }

        FinanceRecord savedRecord = financeRecordRepository.save(record);
        return convertToDTO(savedRecord);
    }

    @Override
    public void deleteFinanceRecord(Long id) {
        FinanceRecord record = financeRecordRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Finance Record", "id", id));

        financeRecordRepository.delete(record);
    }

    @Override
    @Transactional(readOnly = true)
    public List<FinanceRecordDTO> getFinanceRecordsByBusiness(Long businessId) {
        Business business = businessRepository.findById(businessId)
                .orElseThrow(() -> new ResourceNotFoundException("Business", "id", businessId));

        return financeRecordRepository.findByBusinessBusinessId(businessId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public Map<String, Object> getFinancialSummary(Long businessId) {
        Business business = businessRepository.findById(businessId)
                .orElseThrow(() -> new ResourceNotFoundException("Business", "id", businessId));

        List<FinanceRecord> records = financeRecordRepository.findByBusinessBusinessId(businessId);

        if (records.isEmpty()) {
            throw new BusinessException("No finance records found for this business");
        }

        double totalIncome = records.stream()
                .filter(r -> r.getType().equalsIgnoreCase("INCOME"))
                .mapToDouble(FinanceRecord::getAmount)
                .sum();

        double totalExpense = records.stream()
                .filter(r -> r.getType().equalsIgnoreCase("EXPENSE"))
                .mapToDouble(FinanceRecord::getAmount)
                .sum();

        Map<String, Object> summary = new HashMap<>();
        summary.put("businessId", businessId);
        summary.put("businessName", business.getBusinessName());
        summary.put("totalIncome", totalIncome);
        summary.put("totalExpense", totalExpense);
        summary.put("netProfit", totalIncome - totalExpense);
        summary.put("totalRecords", records.size());
        summary.put("isProfitable", (totalIncome - totalExpense) >= 0);

        return summary;
    }

    @Override
    @Transactional(readOnly = true)
    public Map<String, Object> calculateProfitLoss(Long businessId) {
        Business business = businessRepository.findById(businessId)
                .orElseThrow(() -> new ResourceNotFoundException("Business", "id", businessId));

        List<FinanceRecord> incomeRecords = financeRecordRepository.findByBusinessBusinessIdAndType(businessId,
                "INCOME");
        List<FinanceRecord> expenseRecords = financeRecordRepository.findByBusinessBusinessIdAndType(businessId,
                "EXPENSE");

        if (incomeRecords.isEmpty() && expenseRecords.isEmpty()) {
            throw new BusinessException("No finance records found for profit/loss calculation");
        }

        double totalIncome = incomeRecords.stream().mapToDouble(FinanceRecord::getAmount).sum();
        double totalExpense = expenseRecords.stream().mapToDouble(FinanceRecord::getAmount).sum();
        double profit = totalIncome - totalExpense;

        Map<String, Object> profitLoss = new HashMap<>();
        profitLoss.put("businessId", businessId);
        profitLoss.put("businessName", business.getBusinessName());
        profitLoss.put("totalIncome", totalIncome);
        profitLoss.put("totalExpense", totalExpense);
        profitLoss.put("profit", profit);
        profitLoss.put("isProfit", profit >= 0);
        profitLoss.put("profitMargin", totalIncome > 0 ? (profit / totalIncome) * 100 : 0);
        profitLoss.put("incomeRecords", incomeRecords.size());
        profitLoss.put("expenseRecords", expenseRecords.size());

        return profitLoss;
    }

    private FinanceRecordDTO convertToDTO(FinanceRecord record) {
        return new FinanceRecordDTO(
                record.getRecordId(),
                record.getType(),
                record.getAmount(),
                record.getCategory(),
                record.getDescription(),
                record.getTransactionDate(),
                record.getCreatedAt(),
                record.getBusiness().getBusinessId(),
                record.getBusiness().getBusinessName(),
                record.getRelatedUser() != null ? record.getRelatedUser().getUserId() : null);
    }

    private final ManagerAssignmentRepository managerAssignmentRepository;

    @Override
    @Transactional
    public FinanceRecordDTO createMyFinanceRecord(String managerEmail, FinanceRecordDTO financeRecordDTO) {
        Long businessId = getManagerBusinessId(managerEmail);

        com.biznest.model.User manager = userRepository.findByEmail(managerEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", managerEmail));

        financeRecordDTO.setBusinessId(businessId);
        financeRecordDTO.setRelatedUserId(manager.getUserId());

        return createFinanceRecord(financeRecordDTO);
    }

    @Override
    @Transactional(readOnly = true)
    public List<FinanceRecordDTO> getMyFinanceRecords(String managerEmail) {
        Long businessId = getManagerBusinessId(managerEmail);
        return getFinanceRecordsByBusiness(businessId);
    }

    @Override
    @Transactional(readOnly = true)
    public Object getMyFinancialSummary(String managerEmail) {
        Long businessId = getManagerBusinessId(managerEmail);
        return getFinancialSummary(businessId);
    }

    @Override
    @Transactional(readOnly = true)
    public List<FinanceRecordDTO> getMySalarySlips(String employeeEmail) {
        com.biznest.model.User employee = userRepository.findByEmail(employeeEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", employeeEmail));

        return financeRecordRepository.findByRelatedUserUserId(employee.getUserId()).stream()
                .filter(record -> "SALARY".equalsIgnoreCase(record.getCategory()))
                .sorted((r1, r2) -> r2.getTransactionDate().compareTo(r1.getTransactionDate()))
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<Map<String, Object>> getMonthlyFinanceSummary(Long businessId) {
        Business business = businessRepository.findById(businessId)
                .orElseThrow(() -> new ResourceNotFoundException("Business", "id", businessId));

        List<FinanceRecord> records = financeRecordRepository.findByBusinessBusinessId(businessId);

        // Group by Month (YYYY-MM)
        Map<String, Map<String, Double>> monthlyData = new HashMap<>();

        for (FinanceRecord record : records) {
            String month = record.getTransactionDate().getMonth().toString().substring(0, 3); // JAN, FEB...
            monthlyData.putIfAbsent(month, new HashMap<>());
            Map<String, Double> data = monthlyData.get(month);

            if (record.getType().equalsIgnoreCase("INCOME")) {
                data.merge("income", record.getAmount(), Double::sum);
            } else {
                data.merge("expense", record.getAmount(), Double::sum);
            }
        }

        // Format for Recharts (name: Month, income: X, expense: Y)
        return monthlyData.entrySet().stream()
                .map(entry -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("name", entry.getKey());
                    map.put("income", entry.getValue().getOrDefault("income", 0.0));
                    map.put("expense", entry.getValue().getOrDefault("expense", 0.0));
                    return map;
                })
                .sorted((a, b) -> {
                    String[] months = { "JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV",
                            "DEC" };
                    String m1 = (String) a.get("name");
                    String m2 = (String) b.get("name");
                    int i1 = -1, i2 = -1;
                    for (int i = 0; i < months.length; i++) {
                        if (months[i].equals(m1))
                            i1 = i;
                        if (months[i].equals(m2))
                            i2 = i;
                    }
                    return Integer.compare(i1, i2);
                })
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<Map<String, Object>> getExpenseByCategory(Long businessId) {
        Business business = businessRepository.findById(businessId)
                .orElseThrow(() -> new ResourceNotFoundException("Business", "id", businessId));

        List<FinanceRecord> records = financeRecordRepository.findByBusinessBusinessIdAndType(businessId, "EXPENSE");

        return records.stream()
                .collect(Collectors.groupingBy(FinanceRecord::getCategory,
                        Collectors.summingDouble(FinanceRecord::getAmount)))
                .entrySet().stream()
                .map(entry -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("name", entry.getKey()); // Category Name
                    map.put("value", entry.getValue()); // Total Amount
                    return map;
                })
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<Map<String, Object>> getMyMonthlyFinanceSummary(String managerEmail) {
        Long businessId = getManagerBusinessId(managerEmail);
        return getMonthlyFinanceSummary(businessId);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Map<String, Object>> getMyExpenseByCategory(String managerEmail) {
        Long businessId = getManagerBusinessId(managerEmail);
        return getExpenseByCategory(businessId);
    }

    private Long getManagerBusinessId(String email) {
        com.biznest.model.User manager = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));

        // Try to find assignment first
        var assignmentOpt = managerAssignmentRepository.findFirstByManagerUserId(manager.getUserId());

        if (assignmentOpt.isPresent()) {
            return assignmentOpt.get().getBusiness().getBusinessId();
        } else if (manager.getBusiness() != null) {
            // Fallback to direct business relationship
            return manager.getBusiness().getBusinessId();
        } else {
            throw new BusinessException("User is not assigned to any business");
        }
    }

    @Override
    @Transactional(readOnly = true)
    public List<Map<String, Object>> getAllBusinessesMonthlyFinanceSummary() {
        List<FinanceRecord> records = financeRecordRepository.findAll();

        // Use the same helper method or logic to group by month
        // Since the logic is identical to getMonthlyFinanceSummary but with a different
        // input list,
        // we can extract the grouping logic if we wanted, but for now I'll duplicate
        // the stream logic to keep it simple and safe.

        Map<String, Map<String, Double>> monthlyData = new HashMap<>();

        for (FinanceRecord record : records) {
            // Handle potential null transaction dates safely, though they should be set
            if (record.getTransactionDate() == null)
                continue;

            String month = record.getTransactionDate().getMonth().toString().substring(0, 3); // JAN, FEB...
            monthlyData.putIfAbsent(month, new HashMap<>());
            Map<String, Double> data = monthlyData.get(month);

            if ("INCOME".equalsIgnoreCase(record.getType())) {
                data.merge("income", record.getAmount(), (a, b) -> a + b);
            } else {
                data.merge("expense", record.getAmount(), (a, b) -> a + b);
            }
        }

        return monthlyData.entrySet().stream()
                .map(entry -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("name", entry.getKey());
                    map.put("income", entry.getValue().getOrDefault("income", 0.0));
                    map.put("expense", entry.getValue().getOrDefault("expense", 0.0));
                    return map;
                })
                .sorted((a, b) -> {
                    String[] months = { "JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV",
                            "DEC" };
                    String m1 = (String) a.get("name");
                    String m2 = (String) b.get("name");
                    int i1 = -1, i2 = -1;
                    for (int i = 0; i < months.length; i++) {
                        if (months[i].equals(m1))
                            i1 = i;
                        if (months[i].equals(m2))
                            i2 = i;
                    }
                    return Integer.compare(i1, i2);
                })
                .collect(Collectors.toList());
    }
}