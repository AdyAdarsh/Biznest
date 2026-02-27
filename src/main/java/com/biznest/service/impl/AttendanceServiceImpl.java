package com.biznest.service.impl;

import com.biznest.exception.BusinessException;
import com.biznest.exception.ResourceNotFoundException;
import com.biznest.model.Attendance;
import com.biznest.model.User;
import com.biznest.repository.AttendanceRepository;
import com.biznest.repository.UserRepository;
import com.biznest.service.AttendanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class AttendanceServiceImpl implements AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final UserRepository userRepository;

    @Override
    public Attendance checkIn(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        LocalDate today = LocalDate.now();
        if (attendanceRepository.findByUserAndDate(user, today).isPresent()) {
            throw new BusinessException("Already checked in today");
        }

        Attendance attendance = new Attendance();
        attendance.setUser(user);
        attendance.setDate(today);
        attendance.setCheckInTime(LocalDateTime.now());
        attendance.setStatus("PRESENT");

        return attendanceRepository.save(attendance);
    }

    @Override
    public Attendance checkOut(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        LocalDate today = LocalDate.now();
        Attendance attendance = attendanceRepository.findByUserAndDate(user, today)
                .orElseThrow(() -> new BusinessException("No check-in record found for today"));

        if (attendance.getCheckOutTime() != null) {
            throw new BusinessException("Already checked out today");
        }

        attendance.setCheckOutTime(LocalDateTime.now());
        return attendanceRepository.save(attendance);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Attendance> getAttendanceHistory(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        return attendanceRepository.findByUserOrderByDateDesc(user);
    }

    @Override
    @Transactional(readOnly = true)
    public Attendance getTodayAttendance(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        return attendanceRepository.findByUserAndDate(user, LocalDate.now())
                .orElse(null);
    }
}
