package com.fitai.backend.controller;

import com.fitai.backend.model.Meal;
import com.fitai.backend.service.DietService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/diet")
public class DietController {

    private final DietService dietService;

    public DietController(DietService dietService) {
        this.dietService = dietService;
    }

    @GetMapping("/macros")
    public ResponseEntity<Map<String, Object>> getDailyMacros() {
        Map<String, Object> macros = dietService.calculateDailyMacros();
        return ResponseEntity.ok(macros);
    }

    @GetMapping("/meals/today")
    public ResponseEntity<List<Meal>> getTodayMeals() {
        List<Meal> meals = dietService.getTodayMeals();
        return ResponseEntity.ok(meals);
    }
}
