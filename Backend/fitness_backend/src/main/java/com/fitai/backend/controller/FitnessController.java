package com.fitai.backend.controller;

import com.fitai.backend.dto.FitnessStats;
import com.fitai.backend.service.FitnessService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/fitness")
public class FitnessController {

    @Autowired
    private FitnessService fitnessService;

    @GetMapping("/stats")
    public ResponseEntity<FitnessStats> getOverviewStats() {
        FitnessStats stats = fitnessService.getOverviewStats();
        return ResponseEntity.ok(stats);
    }
}
