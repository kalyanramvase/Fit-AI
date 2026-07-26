package com.fitai.backend.controller;

import com.fitai.backend.model.WorkoutProgram;
import com.fitai.backend.service.WorkoutService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/workouts")
public class WorkoutController {

    private final WorkoutService workoutService;

    public WorkoutController(WorkoutService workoutService) {
        this.workoutService = workoutService;
    }

    @GetMapping
    public ResponseEntity<List<WorkoutProgram>> getPrograms() {
        List<WorkoutProgram> programs = workoutService.getAllPrograms();
        return ResponseEntity.ok(programs);
    }
}
