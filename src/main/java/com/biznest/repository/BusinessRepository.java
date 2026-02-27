package com.biznest.repository;

import com.biznest.model.Business;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface BusinessRepository extends JpaRepository<Business, Long> {
    List<Business> findByOwnerUserId(Long ownerId);
    List<Business> findByBusinessNameContainingIgnoreCase(String name);
    long countByOwnerUserId(Long ownerId);
}