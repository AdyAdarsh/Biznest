package com.biznest.repository;

import com.biznest.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    boolean existsByBusiness_BusinessIdAndRoleAndUserIdNot(Long businessId, String role, Long userId);
}