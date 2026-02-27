package com.biznest.repository;

import com.biznest.model.ManagerAssignment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ManagerAssignmentRepository extends JpaRepository<ManagerAssignment, Long> {
    List<ManagerAssignment> findByManagerUserId(Long managerId);

    Optional<ManagerAssignment> findFirstByManagerUserId(Long managerId);

    boolean existsByManagerUserIdAndBusinessBusinessId(Long managerId, Long businessId);
}
