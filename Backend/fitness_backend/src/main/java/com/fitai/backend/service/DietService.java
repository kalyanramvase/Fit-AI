package com.fitai.backend.service;

import com.fitai.backend.model.Meal;
import com.fitai.backend.repository.MealRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class DietService {

    private final MealRepository mealRepository;

    public DietService(MealRepository mealRepository) {
        this.mealRepository = mealRepository;
    }

    public Map<String, Object> calculateDailyMacros() {
        List<Meal> meals = mealRepository.findAll();
        int totalCalories = 0;
        int protein = 0;
        int carbs = 0;
        int fat = 0;

        for (Meal meal : meals) {
            totalCalories += meal.getCalories();
            protein += meal.getProtein();
            carbs += meal.getCarbs();
            fat += meal.getFat();
        }

        if (meals.isEmpty()) {
            protein = 120;
            carbs = 200;
            fat = 65;
            totalCalories = 1865;
        }

        Map<String, Object> macros = new HashMap<>();
        macros.put("totalCalories", totalCalories);
        macros.put("protein", protein);
        macros.put("carbs", carbs);
        macros.put("fat", fat);

        return macros;
    }

    public List<Meal> getTodayMeals() {
        return mealRepository.findAll();
    }
}
