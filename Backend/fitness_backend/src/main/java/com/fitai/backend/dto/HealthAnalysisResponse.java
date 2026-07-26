package com.fitai.backend.dto;

import java.util.List;
import java.util.Map;

public class HealthAnalysisResponse {
    private String status;
    private String agent;
    private int healthScore;
    private double bmi;
    private String bmiCategory;
    private int bmr;
    private int dailyCalories;
    private int dailyCalorieNeeds;
    private String idealWeightRange;
    private String healthStatus;
    private String hydrationStatus;
    private String sleepStatus;
    private String injuryRisk;
    private String fitnessSummary;
    private String healthSummary;
    private List<String> strengths;
    private List<String> areasForImprovement;
    private String recoveryAnalysis;
    private List<String> lifestyleRecommendations;
    private List<String> sportSpecificRecommendations;
    private String injuryConsiderations;
    private List<String> personalizedActionPlan;
    private Map<String, Object> analysis;
    private List<String> riskFactors;
    private List<String> recommendations;
    private String summary;

    public HealthAnalysisResponse() {}

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getAgent() { return agent; }
    public void setAgent(String agent) { this.agent = agent; }

    public int getHealthScore() { return healthScore; }
    public void setHealthScore(int healthScore) { this.healthScore = healthScore; }

    public double getBmi() { return bmi; }
    public void setBmi(double bmi) { this.bmi = bmi; }

    public String getBmiCategory() { return bmiCategory; }
    public void setBmiCategory(String bmiCategory) { this.bmiCategory = bmiCategory; }

    public int getBmr() { return bmr; }
    public void setBmr(int bmr) { this.bmr = bmr; }

    public int getDailyCalories() { return dailyCalories; }
    public void setDailyCalories(int dailyCalories) { this.dailyCalories = dailyCalories; }

    public int getDailyCalorieNeeds() { return dailyCalorieNeeds; }
    public void setDailyCalorieNeeds(int dailyCalorieNeeds) { this.dailyCalorieNeeds = dailyCalorieNeeds; }

    public String getIdealWeightRange() { return idealWeightRange; }
    public void setIdealWeightRange(String idealWeightRange) { this.idealWeightRange = idealWeightRange; }

    public String getHealthStatus() { return healthStatus; }
    public void setHealthStatus(String healthStatus) { this.healthStatus = healthStatus; }

    public String getHydrationStatus() { return hydrationStatus; }
    public void setHydrationStatus(String hydrationStatus) { this.hydrationStatus = hydrationStatus; }

    public String getSleepStatus() { return sleepStatus; }
    public void setSleepStatus(String sleepStatus) { this.sleepStatus = sleepStatus; }

    public String getInjuryRisk() { return injuryRisk; }
    public void setInjuryRisk(String injuryRisk) { this.injuryRisk = injuryRisk; }

    public String getFitnessSummary() { return fitnessSummary; }
    public void setFitnessSummary(String fitnessSummary) { this.fitnessSummary = fitnessSummary; }

    public String getHealthSummary() { return healthSummary; }
    public void setHealthSummary(String healthSummary) { this.healthSummary = healthSummary; }

    public List<String> getStrengths() { return strengths; }
    public void setStrengths(List<String> strengths) { this.strengths = strengths; }

    public List<String> getAreasForImprovement() { return areasForImprovement; }
    public void setAreasForImprovement(List<String> areasForImprovement) { this.areasForImprovement = areasForImprovement; }

    public String getRecoveryAnalysis() { return recoveryAnalysis; }
    public void setRecoveryAnalysis(String recoveryAnalysis) { this.recoveryAnalysis = recoveryAnalysis; }

    public List<String> getLifestyleRecommendations() { return lifestyleRecommendations; }
    public void setLifestyleRecommendations(List<String> lifestyleRecommendations) { this.lifestyleRecommendations = lifestyleRecommendations; }

    public List<String> getSportSpecificRecommendations() { return sportSpecificRecommendations; }
    public void setSportSpecificRecommendations(List<String> sportSpecificRecommendations) { this.sportSpecificRecommendations = sportSpecificRecommendations; }

    public String getInjuryConsiderations() { return injuryConsiderations; }
    public void setInjuryConsiderations(String injuryConsiderations) { this.injuryConsiderations = injuryConsiderations; }

    public List<String> getPersonalizedActionPlan() { return personalizedActionPlan; }
    public void setPersonalizedActionPlan(List<String> personalizedActionPlan) { this.personalizedActionPlan = personalizedActionPlan; }

    public Map<String, Object> getAnalysis() { return analysis; }
    public void setAnalysis(Map<String, Object> analysis) { this.analysis = analysis; }

    public List<String> getRiskFactors() { return riskFactors; }
    public void setRiskFactors(List<String> riskFactors) { this.riskFactors = riskFactors; }

    public List<String> getRecommendations() { return recommendations; }
    public void setRecommendations(List<String> recommendations) { this.recommendations = recommendations; }

    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }
}
