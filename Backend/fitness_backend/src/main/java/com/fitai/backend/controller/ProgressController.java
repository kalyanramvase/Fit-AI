package com.fitai.backend.controller;

import com.fitai.backend.dto.BodyComposition;
import com.fitai.backend.dto.StrengthMetrics;
import com.fitai.backend.dto.TrainingHeatmap;
import com.fitai.backend.model.ProgressSnapshot;
import com.fitai.backend.service.ProgressService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/progress")
public class ProgressController {

    private final ProgressService progressService;

    public ProgressController(ProgressService progressService) {
        this.progressService = progressService;
    }

    @GetMapping("/strength")
    public ResponseEntity<StrengthMetrics> getStrengthMetrics() {
        return ResponseEntity.ok(progressService.getStrengthMetrics());
    }

    @GetMapping("/composition")
    public ResponseEntity<BodyComposition> getBodyComposition() {
        return ResponseEntity.ok(progressService.getBodyComposition());
    }

    @GetMapping("/heatmap")
    public ResponseEntity<List<TrainingHeatmap>> getTrainingHeatmap() {
        return ResponseEntity.ok(progressService.getTrainingHeatmap());
    }

    @GetMapping("/consistency")
    public ResponseEntity<Map<String, Object>> getConsistencyData() {
        return ResponseEntity.ok(progressService.getConsistencyData());
    }

    @GetMapping("/nutrition")
    public ResponseEntity<Map<String, Object>> getNutritionAdherence() {
        return ResponseEntity.ok(progressService.getNutritionAdherence());
    }

    @GetMapping("/snapshots")
    public ResponseEntity<List<ProgressSnapshot>> getProgressSnapshots() {
        return ResponseEntity.ok(progressService.getProgressSnapshots());
    }

    @GetMapping("/performance")
    public ResponseEntity<Map<String, Object>> getPerformanceGrowth() {
        return ResponseEntity.ok(progressService.getPerformanceGrowth());
    }
}
