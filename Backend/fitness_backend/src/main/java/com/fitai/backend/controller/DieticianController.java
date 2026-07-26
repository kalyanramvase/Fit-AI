package com.fitai.backend.controller;

import com.fitai.backend.model.FoodLogEntry;
import com.fitai.backend.model.MealPlan;
import com.fitai.backend.service.DieticianService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/dietician")
public class DieticianController {

    @Autowired
    private DieticianService dieticianService;

    @GetMapping("/plan")
    public ResponseEntity<MealPlan> getPlanByDate(@RequestParam("date") String date) {
        Optional<MealPlan> plan = dieticianService.getPlanByDate(date);
        return plan.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.noContent().build());
    }

    @PostMapping("/plan")
    public ResponseEntity<MealPlan> savePlan(@RequestBody MealPlan plan) {
        MealPlan saved = dieticianService.savePlan(plan);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/food-logs")
    public ResponseEntity<List<FoodLogEntry>> getFoodLogs() {
        List<FoodLogEntry> logs = dieticianService.getFoodLogs();
        return ResponseEntity.ok(logs);
    }

    @PostMapping("/food-logs")
    public ResponseEntity<FoodLogEntry> logFood(@RequestBody FoodLogEntry entry) {
        FoodLogEntry saved = dieticianService.logFood(entry);
        return ResponseEntity.ok(saved);
    }
}
