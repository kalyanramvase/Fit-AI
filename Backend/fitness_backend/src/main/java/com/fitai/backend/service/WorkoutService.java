package com.fitai.backend.service;

import com.fitai.backend.model.WorkoutProgram;
import com.fitai.backend.repository.WorkoutProgramRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WorkoutService {

    @Autowired
    private WorkoutProgramRepository workoutProgramRepository;

    public List<WorkoutProgram> getAllPrograms() {
        return workoutProgramRepository.findAll();
    }
}
