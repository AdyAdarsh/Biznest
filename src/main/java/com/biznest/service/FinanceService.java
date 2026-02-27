package com.biznest.service;

import com.biznest.dto.FinanceRecordDTO;
import java.util.List;

public interface FinanceService {
    FinanceRecordDTO createFinanceRecord(FinanceRecordDTO financeRecordDTO);

    void deleteFinanceRecord(Long id);

    List<FinanceRecordDTO> getFinanceRecordsByBusiness(Long businessId);

    Object getFinancialSummary(Long businessId);

    Object calculateProfitLoss(Long businessId);

    // Charts
    java.util.List<java.util.Map<String, Object>> getMonthlyFinanceSummary(Long businessId);

    java.util.List<java.util.Map<String, Object>> getExpenseByCategory(Long businessId);

    // Manager specific
    FinanceRecordDTO createMyFinanceRecord(String managerEmail, FinanceRecordDTO financeRecordDTO);

    List<FinanceRecordDTO> getMyFinanceRecords(String managerEmail);

    Object getMyFinancialSummary(String managerEmail);

    java.util.List<java.util.Map<String, Object>> getMyMonthlyFinanceSummary(String managerEmail);

    java.util.List<java.util.Map<String, Object>> getMyExpenseByCategory(String managerEmail);

    // Employee specific
    List<FinanceRecordDTO> getMySalarySlips(String employeeEmail);

    // New: Aggregate for all businesses
    java.util.List<java.util.Map<String, Object>> getAllBusinessesMonthlyFinanceSummary();
}