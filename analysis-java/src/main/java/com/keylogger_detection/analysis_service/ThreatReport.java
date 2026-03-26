package com.keylogger_detection.analysis_service;

import lombok.AllArgsConstructor;
import lombok.Data;
import java.util.List;

@Data
@AllArgsConstructor
public class ThreatReport {
    private int pid;
    private String name;
    private String path;
    private String threatLevel; // e.g., "Low", "Medium", "High", "Critical"
    private int suspicionScore;
    private List<String> reasons;
}