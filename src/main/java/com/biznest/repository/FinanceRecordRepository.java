package com.biznest.repository;

import com.biznest.model.FinanceRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface FinanceRecordRepository extends JpaRepository<FinanceRecord, Long> {
    List<FinanceRecord> findByBusinessBusinessId(Long businessId);

    List<FinanceRecord> findByBusinessBusinessIdAndType(Long businessId, String type);

    List<FinanceRecord> findByRelatedUserUserId(Long userId);
}