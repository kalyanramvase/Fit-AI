package com.fitai.backend.controller;

import com.fitai.backend.model.DailyWorkoutPlan;
import com.fitai.backend.model.WaterLog;
import com.fitai.backend.model.WorkoutLog;
import com.fitai.backend.service.WorkoutAgentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/workout-agent")
public class WorkoutAgentController {

    private final WorkoutAgentService workoutAgentService;

    public WorkoutAgentController(WorkoutAgentService workoutAgentService) {
        this.workoutAgentService = workoutAgentService;
    }

    @GetMapping("/plan")
    public ResponseEntity<DailyWorkoutPlan> getPlanByDate(@RequestParam("date") String date) {
        Optional<DailyWorkoutPlan> plan = workoutAgentService.getPlanByDate(date);
        return plan.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.noContent().build());
    }

    @PutMapping("/plan")
    public ResponseEntity<DailyWorkoutPlan> updatePlan(@RequestBody DailyWorkoutPlan plan) {
        DailyWorkoutPlan saved = workoutAgentService.updatePlan(plan);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/logs")
    public ResponseEntity<List<WorkoutLog>> getWorkoutLogs() {
        List<WorkoutLog> logs = workoutAgentService.getWorkoutLogs();
        return ResponseEntity.ok(logs);
    }

    @PostMapping("/logs")
    public ResponseEntity<WorkoutLog> saveLog(@RequestBody WorkoutLog log) {
        WorkoutLog saved = workoutAgentService.saveLog(log);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/water")
    public ResponseEntity<WaterLog> getWaterLog(@RequestParam("date") String date) {
        WaterLog log = workoutAgentService.getWaterLog(date);
        return ResponseEntity.ok(log);
    }

    @PostMapping("/water")
    public ResponseEntity<WaterLog> saveWaterLog(@RequestBody WaterLog log) {
        WaterLog saved = workoutAgentService.saveWaterLog(log);
        return ResponseEntity.ok(saved);
    }
}
