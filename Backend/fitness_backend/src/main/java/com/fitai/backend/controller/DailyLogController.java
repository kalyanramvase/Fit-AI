package com.fitai.backend.controller;

import com.fitai.backend.model.DailyLog;
import com.fitai.backend.service.DailyLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/daily-logs")
public class DailyLogController {

    @Autowired
    private DailyLogService dailyLogService;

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
