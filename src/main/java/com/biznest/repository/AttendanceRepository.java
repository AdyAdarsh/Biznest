package com.biznest.repository;

import com.biznest.model.Attendance;
import com.biznest.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    Optional<Attendance> findByUserAndDate(User user, LocalDate date);

    List<Attendance> findByUserOrderByDateDesc(User user);
}
