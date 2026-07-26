package com.fitai.backend.service;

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
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class AiService {

    private final String aiServiceUrl;
    private final RestTemplate restTemplate;

    public AiService(@Value("${ai.service.url:https://ai-service-production-639f.up.railway.app}") String aiServiceUrl) {
        this.aiServiceUrl = aiServiceUrl;
        this.restTemplate = new RestTemplate();
    }

    public HealthAnalysisResponse analyzeHealth(HealthAnalysisRequest request) {
        String url = aiServiceUrl + "/api/v1/health-analysis";
        HttpHeaders headers = createHeaders();
        HttpEntity<HealthAnalysisRequest> entity = new HttpEntity<>(request, headers);
        return restTemplate.postForObject(url, entity, HealthAnalysisResponse.class);
    }

    public MealPlan generateMealPlan(MealPlanRequest request) {
        String url = aiServiceUrl + "/api/v1/meal-plan";
        HttpHeaders headers = createHeaders();
        HttpEntity<MealPlanRequest> entity = new HttpEntity<>(request, headers);
        return restTemplate.postForObject(url, entity, MealPlan.class);
    }

    public DailyWorkoutPlan generateWorkoutPlan(WorkoutPlanRequest request) {
        String url = aiServiceUrl + "/api/v1/workout-plan";
        HttpHeaders headers = createHeaders();
        HttpEntity<WorkoutPlanRequest> entity = new HttpEntity<>(request, headers);
        return restTemplate.postForObject(url, entity, DailyWorkoutPlan.class);
    }

    public WorkflowResponse runFitnessWorkflow(UserProfile request) {
        String url = aiServiceUrl + "/api/v1/fitness-plan";
        HttpHeaders headers = createHeaders();
        HttpEntity<UserProfile> entity = new HttpEntity<>(request, headers);
        return restTemplate.postForObject(url, entity, WorkflowResponse.class);
    }

    public ChatResponse chatWithCoach(ChatRequest request) {
        String url = aiServiceUrl + "/api/v1/chat";
        HttpHeaders headers = createHeaders();
        HttpEntity<ChatRequest> entity = new HttpEntity<>(request, headers);
        return restTemplate.postForObject(url, entity, ChatResponse.class);
    }

    private HttpHeaders createHeaders() {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        return headers;
    }
}
