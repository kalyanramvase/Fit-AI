package com.fitai.backend.controller;

import com.fitai.backend.model.Meal;
import com.fitai.backend.service.DietService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/diet")
public class DietController {

    @Autowired
    private DietService dietService;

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
