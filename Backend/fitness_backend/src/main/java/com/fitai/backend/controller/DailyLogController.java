package com.fitai.backend.controller;

import com.fitai.backend.model.DailyLog;
import com.fitai.backend.service.DailyLogService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/daily-logs")
public class DailyLogController {

    private final DailyLogService dailyLogService;

    public DailyLogController(DailyLogService dailyLogService) {
        this.dailyLogService = dailyLogService;
    }

    @GetMapping
    public ResponseEntity<List<DailyLog>> getAllLogs() {
        List<DailyLog> logs = dailyLogService.getAllLogs();
        return ResponseEntity.ok(logs);
    }

    @PostMapping
    public ResponseEntity<DailyLog> addLog(@RequestBody DailyLog log) {
        DailyLog saved = dailyLogService.addLog(log);
        return ResponseEntity.ok(saved);
    }
}
