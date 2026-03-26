package com.keylogger_detection.analysis_service; // Or your package name

import lombok.Data;

@Data
public class ProcessData {
    // --- Existing Fields ---
    private int pid;
    private String name;
    private String path;
    private double cpuUsage;

    // --- NEW FIELDS to match the Python script ---
    private String username;
    private String cmdline;
    private String createTime;
}