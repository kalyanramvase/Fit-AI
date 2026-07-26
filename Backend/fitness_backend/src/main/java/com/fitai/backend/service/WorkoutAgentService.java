package com.fitai.backend.service;

import com.fitai.backend.model.DailyWorkoutPlan;
import com.fitai.backend.model.WaterLog;
import com.fitai.backend.model.WorkoutLog;
import com.fitai.backend.repository.DailyWorkoutPlanRepository;
import com.fitai.backend.repository.WaterLogRepository;
import com.fitai.backend.repository.WorkoutLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class WorkoutAgentService {

    @Autowired
    private DailyWorkoutPlanRepository dailyWorkoutPlanRepository;

    @Autowired
    private WorkoutLogRepository workoutLogRepository;

    @Autowired
    private WaterLogRepository waterLogRepository;

    public Optional<DailyWorkoutPlan> getPlanByDate(String date) {
        return dailyWorkoutPlanRepository.findByDate(date);
    }

    public DailyWorkoutPlan updatePlan(DailyWorkoutPlan plan) {
        if (plan.getId() == null || plan.getId().trim().isEmpty()) {
            plan.setId("wp-" + UUID.randomUUID().toString());
        }
        return dailyWorkoutPlanRepository.save(plan);
    }

    public List<WorkoutLog> getWorkoutLogs() {
        return workoutLogRepository.findAll();
    }

    public WorkoutLog saveLog(WorkoutLog log) {
        if (log.getId() == null || log.getId().trim().isEmpty()) {
            log.setId("wl-" + UUID.randomUUID().toString());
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
