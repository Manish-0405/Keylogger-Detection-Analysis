package com.keylogger_detection.analysis_service;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.HashSet; // <-- NEW IMPORT
import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/v1")
public class AnalysisController {

    private static final Set<String> SIGNATURE_THREATS = Set.of(
            "keylogger.exe", "spyware.exe", "badprocess.exe", "code.exe"
    );

    @PostMapping("/analyze")
    public List<ThreatReport> analyzeSystemData(@RequestBody List<ProcessData> processes) {
        System.out.println("Received " + processes.size() + " processes. Starting heuristic analysis...");

        List<ThreatReport> threats = new ArrayList<>();
        // ADDED: A set to track names we've already created a report for.
        Set<String> reportedThreats = new HashSet<>();

        for (ProcessData process : processes) {
            if (process.getName() == null) continue;

            // ADDED: If we have already reported this name, skip to the next process.
            if (reportedThreats.contains(process.getName())) {
                continue;
            }

            int score = 0;
            List<String> reasons = new ArrayList<>();
            String processNameLower = process.getName().toLowerCase();

            if (SIGNATURE_THREATS.contains(processNameLower)) {
                score += 50;
                reasons.add("Process name matches a known threat signature.");
            }

            if (process.getPath() != null && (process.getPath().toLowerCase().contains("temp") || process.getPath().toLowerCase().contains("appdata"))) {
                score += 25;
                reasons.add("Running from a temporary or hidden user directory.");
            }

            if (processNameLower.equals("svch0st.exe") || processNameLower.equals("explorerr.exe")) {
                score += 40;
                reasons.add("Process name is suspiciously similar to a core system process.");
            }

            if (process.getCpuUsage() > 10.0 && !isLikelyBenign(processNameLower)) {
                 score += 15;
                 reasons.add("High CPU usage (" + process.getCpuUsage() + "%) for a non-standard process.");
            }

            if (score > 0) {
                String threatLevel = getThreatLevel(score);
                threats.add(new ThreatReport(
                    process.getPid(), // Note: This will be the PID of the *first* instance found
                    process.getName(),
                    process.getPath(),
                    threatLevel,
                    score,
                    reasons
                ));
                // ADDED: Add the name to our set so we don't report it again.
                reportedThreats.add(process.getName());
            }
        }
        System.out.println("Analysis complete. Found " + threats.size() + " unique potential threats.");
        return threats;
    }

    private String getThreatLevel(int score) {
        if (score >= 75) return "CRITICAL";
        if (score >= 50) return "High";
        if (score >= 25) return "Medium";
        return "Low";
    }

    private boolean isLikelyBenign(String lowerCaseName) {
        return lowerCaseName.equals("chrome.exe") || 
               lowerCaseName.equals("firefox.exe") ||
               lowerCaseName.equals("idea64.exe");
    }
}