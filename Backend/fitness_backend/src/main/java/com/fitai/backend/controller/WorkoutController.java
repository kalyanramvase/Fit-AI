package com.fitai.backend.controller;

import com.fitai.backend.model.WorkoutProgram;
import com.fitai.backend.service.WorkoutService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/workouts")
public class WorkoutController {

    @Autowired
    private WorkoutService workoutService;

    @GetMapping
    public ResponseEntity<List<WorkoutProgram>> getPrograms() {
        List<WorkoutProgram> programs = workoutService.getAllPrograms();
        return ResponseEntity.ok(programs);
    }
}
