package com.fitai.backend.service;

import com.fitai.backend.model.DailyWorkoutPlan;
import com.fitai.backend.model.WaterLog;
import com.fitai.backend.model.WorkoutLog;
import com.fitai.backend.repository.DailyWorkoutPlanRepository;
import com.fitai.backend.repository.WaterLogRepository;
import com.fitai.backend.repository.WorkoutLogRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class WorkoutAgentService {

    private final DailyWorkoutPlanRepository dailyWorkoutPlanRepository;
    private final WorkoutLogRepository workoutLogRepository;
    private final WaterLogRepository waterLogRepository;

    public WorkoutAgentService(
            DailyWorkoutPlanRepository dailyWorkoutPlanRepository,
            WorkoutLogRepository workoutLogRepository,
            WaterLogRepository waterLogRepository) {
        this.dailyWorkoutPlanRepository = dailyWorkoutPlanRepository;
        this.workoutLogRepository = workoutLogRepository;
        this.waterLogRepository = waterLogRepository;
    }

    public Optional<DailyWorkoutPlan> getPlanByDate(String date) {
        return dailyWorkoutPlanRepository.findByDate(date);
    }

    public DailyWorkoutPlan updatePlan(DailyWorkoutPlan plan) {
        if (plan.getId() == null || plan.getId().isBlank()) {
            plan.setId("wp-" + UUID.randomUUID());
        }
        return dailyWorkoutPlanRepository.save(plan);
    }

    public List<WorkoutLog> getWorkoutLogs() {
        return workoutLogRepository.findAll();
    }

    public WorkoutLog saveLog(WorkoutLog log) {
        if (log.getId() == null || log.getId().isBlank()) {
            log.setId("wl-" + UUID.randomUUID());
        }
        return workoutLogRepository.save(log);
    }

    public WaterLog getWaterLog(String date) {
        Optional<WaterLog> log = waterLogRepository.findByDate(date);
        return log.orElseGet(() -> new WaterLog(date, 0, 12));
    }

    public WaterLog saveWaterLog(WaterLog log) {
        return waterLogRepository.save(log);
    }
}
