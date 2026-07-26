package com.fitai.backend.controller;

import com.fitai.backend.dto.ChatRequest;
import com.fitai.backend.dto.ChatResponse;
import com.fitai.backend.dto.HealthAnalysisRequest;
import com.fitai.backend.dto.HealthAnalysisResponse;
import com.fitai.backend.dto.MealPlanRequest;
import com.fitai.backend.dto.WorkflowResponse;
import com.fitai.backend.dto.WorkoutPlanRequest;
import com.fitai.backend.model.DailyWorkoutPlan;
import com.fitai.backend.model.MealPlan;
import com.fitai.backend.model.UserProfile;
import com.fitai.backend.service.AiService;
import com.fitai.backend.service.DieticianService;
import com.fitai.backend.service.WorkoutAgentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1")
public class AiController {

    private final AiService aiService;
    private final WorkoutAgentService workoutAgentService;
    private final DieticianService dieticianService;

    public AiController(AiService aiService, WorkoutAgentService workoutAgentService, DieticianService dieticianService) {
        this.aiService = aiService;
        this.workoutAgentService = workoutAgentService;
        this.dieticianService = dieticianService;
    }

    @PostMapping("/health-analysis")
    public ResponseEntity<HealthAnalysisResponse> analyzeHealth(@RequestBody HealthAnalysisRequest request) {
        HealthAnalysisResponse response = aiService.analyzeHealth(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/meal-plan")
    public ResponseEntity<MealPlan> generateMealPlan(@RequestBody MealPlanRequest request) {
        MealPlan response = aiService.generateMealPlan(request);
        if (response != null) {
            dieticianService.savePlan(response);
        }
        return ResponseEntity.ok(response);
    }

    @PostMapping("/workout-plan")
    public ResponseEntity<DailyWorkoutPlan> generateWorkoutPlan(@RequestBody WorkoutPlanRequest request) {
        DailyWorkoutPlan response = aiService.generateWorkoutPlan(request);
        if (response != null) {
            workoutAgentService.updatePlan(response);
        }
        return ResponseEntity.ok(response);
    }

    @PostMapping("/fitness-plan")
    public ResponseEntity<WorkflowResponse> runFitnessWorkflow(@RequestBody UserProfile request) {
        WorkflowResponse response = aiService.runFitnessWorkflow(request);
        if (response != null) {
            if (response.getWorkoutPlan() != null) {
                workoutAgentService.updatePlan(response.getWorkoutPlan());
            }
            if (response.getMealPlan() != null) {
                dieticianService.savePlan(response.getMealPlan());
            }
        }
        return ResponseEntity.ok(response);
    }

    @PostMapping("/chat")
    public ResponseEntity<ChatResponse> chatWithCoach(@RequestBody ChatRequest request) {
        ChatResponse response = aiService.chatWithCoach(request);
        return ResponseEntity.ok(response);
    }
}
