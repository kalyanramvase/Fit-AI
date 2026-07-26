package com.fitai.backend.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fitai.backend.model.DailyWorkoutPlan;
import com.fitai.backend.model.MealPlan;

public class WorkflowResponse {
    
    @JsonProperty("health_analysis")
    private HealthAnalysisResponse healthAnalysis;

    @JsonProperty("meal_plan")
    private MealPlan mealPlan;

    @JsonProperty("workout_plan")
    private DailyWorkoutPlan workoutPlan;

    public WorkflowResponse() {}

    public WorkflowResponse(HealthAnalysisResponse healthAnalysis, MealPlan mealPlan, DailyWorkoutPlan workoutPlan) {
        this.healthAnalysis = healthAnalysis;
        this.mealPlan = mealPlan;
        this.workoutPlan = workoutPlan;
    }

    public HealthAnalysisResponse getHealthAnalysis() {
        return healthAnalysis;
    }

    public void setHealthAnalysis(HealthAnalysisResponse healthAnalysis) {
        this.healthAnalysis = healthAnalysis;
    }

    public MealPlan getMealPlan() {
        return mealPlan;
    }

    public void setMealPlan(MealPlan mealPlan) {
        this.mealPlan = mealPlan;
    }

    public DailyWorkoutPlan getWorkoutPlan() {
        return workoutPlan;
    }

    public void setWorkoutPlan(DailyWorkoutPlan workoutPlan) {
        this.workoutPlan = workoutPlan;
    }
}
