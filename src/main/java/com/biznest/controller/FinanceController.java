package com.biznest.controller;

import com.biznest.dto.FinanceRecordDTO;
import com.biznest.service.FinanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/finance")
public class FinanceController {

    private final FinanceService financeService;

    public FinanceController(FinanceService financeService) {
        this.financeService = financeService;
    }

    @PostMapping("/record")
    @PreAuthorize("hasAnyRole('OWNER', 'MANAGER')")
    public ResponseEntity<FinanceRecordDTO> createFinanceRecord(@RequestBody FinanceRecordDTO financeRecordDTO) {
        FinanceRecordDTO created = financeService.createFinanceRecord(financeRecordDTO);
        return ResponseEntity.ok(created);
    }

    @GetMapping("/business/{businessId}")
    @PreAuthorize("hasAnyRole('OWNER', 'MANAGER')")
    public ResponseEntity<List<FinanceRecordDTO>> getFinanceRecordsByBusiness(@PathVariable Long businessId) {
        List<FinanceRecordDTO> records = financeService.getFinanceRecordsByBusiness(businessId);
        return ResponseEntity.ok(records);
    }

    @GetMapping("/summary/{businessId}")
    @PreAuthorize("hasAnyRole('OWNER', 'MANAGER')")
    public ResponseEntity<?> getFinancialSummary(@PathVariable Long businessId) {
        Object summary = financeService.getFinancialSummary(businessId);
        return ResponseEntity.ok(summary);
    }

    @GetMapping("/profit-loss/{businessId}")
    @PreAuthorize("hasAnyRole('OWNER', 'MANAGER')")
    public ResponseEntity<?> getProfitLoss(@PathVariable Long businessId) {
        Object profitLoss = financeService.calculateProfitLoss(businessId);
        return ResponseEntity.ok(profitLoss);
    }

    @DeleteMapping("/record/{id}")
    @PreAuthorize("hasRole('OWNER')")
    public ResponseEntity<Void> deleteFinanceRecord(@PathVariable Long id) {
        financeService.deleteFinanceRecord(id);
        return ResponseEntity.ok().build();
    }

    // Manager Endpoints

    @PostMapping("/my-record")
    @PreAuthorize("hasRole('MANAGER')")
    public ResponseEntity<FinanceRecordDTO> createMyFinanceRecord(
            @RequestBody FinanceRecordDTO financeRecordDTO,
            java.security.Principal principal) {
        FinanceRecordDTO created = financeService.createMyFinanceRecord(principal.getName(), financeRecordDTO);
        return ResponseEntity.ok(created);
    }

    @GetMapping("/my-records")
    @PreAuthorize("hasRole('MANAGER')")
    public ResponseEntity<List<FinanceRecordDTO>> getMyFinanceRecords(java.security.Principal principal) {
        List<FinanceRecordDTO> records = financeService.getMyFinanceRecords(principal.getName());
        return ResponseEntity.ok(records);
    }

    @GetMapping("/my-summary")
    @PreAuthorize("hasRole('MANAGER')")
    public ResponseEntity<?> getMyFinancialSummary(java.security.Principal principal) {
        Object summary = financeService.getMyFinancialSummary(principal.getName());
        return ResponseEntity.ok(summary);
    }

    @GetMapping("/employee/my-slips")
    @PreAuthorize("hasRole('EMPLOYEE')")
    public ResponseEntity<List<FinanceRecordDTO>> getMySalarySlips(java.security.Principal principal) {
        List<FinanceRecordDTO> records = financeService.getMySalarySlips(principal.getName());
        return ResponseEntity.ok(records);
    }

    // Chart Endpoints

    @GetMapping("/chart/monthly/{businessId}")
    @PreAuthorize("hasAnyRole('OWNER', 'MANAGER')")
    public ResponseEntity<List<?>> getMonthlyFinanceSummary(@PathVariable Long businessId) {
        return ResponseEntity.ok(financeService.getMonthlyFinanceSummary(businessId));
    }

    @GetMapping("/chart/category/{businessId}")
    @PreAuthorize("hasAnyRole('OWNER', 'MANAGER')")
    public ResponseEntity<List<?>> getExpenseByCategory(@PathVariable Long businessId) {
        return ResponseEntity.ok(financeService.getExpenseByCategory(businessId));
    }

    @GetMapping("/my-chart/monthly")
    @PreAuthorize("hasRole('MANAGER')")
    public ResponseEntity<List<?>> getMyMonthlyFinanceSummary(java.security.Principal principal) {
        return ResponseEntity.ok(financeService.getMyMonthlyFinanceSummary(principal.getName()));
    }

    @GetMapping("/my-chart/category")
    @PreAuthorize("hasRole('MANAGER')")
    public ResponseEntity<List<?>> getMyExpenseByCategory(java.security.Principal principal) {
        return ResponseEntity.ok(financeService.getMyExpenseByCategory(principal.getName()));
    }

    @GetMapping("/chart/monthly/all")
    @PreAuthorize("hasRole('OWNER')")
    public ResponseEntity<List<?>> getAllBusinessesMonthlyFinanceSummary() {
        return ResponseEntity.ok(financeService.getAllBusinessesMonthlyFinanceSummary());
    }
}