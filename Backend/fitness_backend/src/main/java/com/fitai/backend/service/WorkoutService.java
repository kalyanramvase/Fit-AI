package com.fitai.backend.service;

import com.fitai.backend.model.WorkoutProgram;
import com.fitai.backend.repository.WorkoutProgramRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WorkoutService {

    private final WorkoutProgramRepository workoutProgramRepository;

    public WorkoutService(WorkoutProgramRepository workoutProgramRepository) {
        this.workoutProgramRepository = workoutProgramRepository;
    }

    public List<WorkoutProgram> getAllPrograms() {
        return workoutProgramRepository.findAll();
    }
}
