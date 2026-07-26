package com.fitai.backend.service;

import com.fitai.backend.model.FoodLogEntry;
import com.fitai.backend.model.MealPlan;
import com.fitai.backend.repository.FoodLogEntryRepository;
import com.fitai.backend.repository.MealPlanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class DieticianService {

    @Autowired
    private MealPlanRepository mealPlanRepository;

    @Autowired
    private FoodLogEntryRepository foodLogEntryRepository;

    public Optional<MealPlan> getPlanByDate(String date) {
        return mealPlanRepository.findByDate(date);
    }

    public MealPlan savePlan(MealPlan plan) {
        if (plan.getId() == null || plan.getId().trim().isEmpty()) {
            plan.setId("mp-" + UUID.randomUUID().toString());
        }
        return mealPlanRepository.save(plan);
    }

    public List<FoodLogEntry> getFoodLogs() {
        return foodLogEntryRepository.findAll();
    }

    public FoodLogEntry logFood(FoodLogEntry entry) {
        if (entry.getId() == null || entry.getId().trim().isEmpty()) {
            entry.setId("fl-" + UUID.randomUUID().toString());
        }
        if (entry.getTimestamp() == null) {
            entry.setTimestamp(java.time.Instant.now().toString());
        }
        return foodLogEntryRepository.save(entry);
    }
}
