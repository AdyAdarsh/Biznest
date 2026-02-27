package com.biznest.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ScheduleDTO {
    private String shiftType; // "Day Shift" or "Night Shift"
    private LocalTime startTime;
    private LocalTime endTime;
    private int weekNumber; // Current week number of the year
    private String description; // e.g. "Rotating shift for this week"
}
