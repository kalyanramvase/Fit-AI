package com.fitai.backend.controller;

import com.fitai.backend.dto.FitnessStats;
import com.fitai.backend.service.FitnessService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/fitness")
public class FitnessController {

    private final FitnessService fitnessService;

    public FitnessController(FitnessService fitnessService) {
        this.fitnessService = fitnessService;
    }

    @GetMapping("/stats")
    public ResponseEntity<FitnessStats> getOverviewStats() {
        FitnessStats stats = fitnessService.getOverviewStats();
        return ResponseEntity.ok(stats);
    }
}
