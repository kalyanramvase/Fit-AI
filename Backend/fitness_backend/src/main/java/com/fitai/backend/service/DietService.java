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

    private static final String KEY_TOTAL_CALORIES = "totalCalories";
    private static final String KEY_PROTEIN = "protein";
    private static final String KEY_CARBS = "carbs";
    private static final String KEY_FAT = "fat";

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
        macros.put(KEY_TOTAL_CALORIES, totalCalories);
        macros.put(KEY_PROTEIN, protein);
        macros.put(KEY_CARBS, carbs);
        macros.put(KEY_FAT, fat);

        return macros;
    }

    public List<Meal> getTodayMeals() {
        return mealRepository.findAll();
    }
}
