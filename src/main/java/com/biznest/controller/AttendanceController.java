package com.biznest.controller;

import com.biznest.model.Attendance;
import com.biznest.service.AttendanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import com.biznest.model.User;
import com.biznest.repository.UserRepository;
import com.biznest.exception.ResourceNotFoundException;

import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@RequiredArgsConstructor
public class AttendanceController {

    private final AttendanceService attendanceService;
    private final UserRepository userRepository;

    private Long getUserIdFromPrincipal(UserDetails userDetails) {
        String email = userDetails.getUsername();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));
        return user.getUserId();
    }

    @PostMapping("/check-in")
    public ResponseEntity<Attendance> checkIn(@AuthenticationPrincipal UserDetails userDetails) {
        Long userId = getUserIdFromPrincipal(userDetails);
        return ResponseEntity.ok(attendanceService.checkIn(userId));
    }

    @PostMapping("/check-out")
    public ResponseEntity<Attendance> checkOut(@AuthenticationPrincipal UserDetails userDetails) {
        Long userId = getUserIdFromPrincipal(userDetails);
        return ResponseEntity.ok(attendanceService.checkOut(userId));
    }

    @GetMapping("/my-history")
    public ResponseEntity<List<Attendance>> getMyHistory(@AuthenticationPrincipal UserDetails userDetails) {
        Long userId = getUserIdFromPrincipal(userDetails);
        return ResponseEntity.ok(attendanceService.getAttendanceHistory(userId));
    }

    @GetMapping("/today")
    public ResponseEntity<Attendance> getTodayAttendance(@AuthenticationPrincipal UserDetails userDetails) {
        Long userId = getUserIdFromPrincipal(userDetails);
        return ResponseEntity.ok(attendanceService.getTodayAttendance(userId));
    }
}
