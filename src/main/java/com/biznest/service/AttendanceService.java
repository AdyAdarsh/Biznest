package com.biznest.service;

import com.biznest.model.Attendance;
import java.util.List;

public interface AttendanceService {
    Attendance checkIn(Long userId);

    Attendance checkOut(Long userId);

    List<Attendance> getAttendanceHistory(Long userId);

    Attendance getTodayAttendance(Long userId);
}
