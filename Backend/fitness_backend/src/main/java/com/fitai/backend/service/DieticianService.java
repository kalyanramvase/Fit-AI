package com.fitai.backend.service;

import com.fitai.backend.model.FoodLogEntry;
import com.fitai.backend.model.MealPlan;
import com.fitai.backend.repository.FoodLogEntryRepository;
import com.fitai.backend.repository.MealPlanRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class DieticianService {

    private final MealPlanRepository mealPlanRepository;
    private final FoodLogEntryRepository foodLogEntryRepository;

    public DieticianService(MealPlanRepository mealPlanRepository, FoodLogEntryRepository foodLogEntryRepository) {
        this.mealPlanRepository = mealPlanRepository;
        this.foodLogEntryRepository = foodLogEntryRepository;
    }

    public Optional<MealPlan> getPlanByDate(String date) {
        return mealPlanRepository.findByDate(date);
    }

    public MealPlan savePlan(MealPlan plan) {
        if (plan.getId() == null || plan.getId().isBlank()) {
            plan.setId("mp-" + UUID.randomUUID());
        }
        return mealPlanRepository.save(plan);
    }

    public List<FoodLogEntry> getFoodLogs() {
        return foodLogEntryRepository.findAll();
    }

    public FoodLogEntry logFood(FoodLogEntry entry) {
        if (entry.getId() == null || entry.getId().isBlank()) {
            entry.setId("fl-" + UUID.randomUUID());
        }
        if (entry.getTimestamp() == null) {
            entry.setTimestamp(Instant.now().toString());
        }
        return foodLogEntryRepository.save(entry);
    }
}
