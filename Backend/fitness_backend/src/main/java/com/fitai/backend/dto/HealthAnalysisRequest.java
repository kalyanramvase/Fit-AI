package com.fitai.backend.dto;

import java.util.List;

public class HealthAnalysisRequest {
    private int age;
    private String gender;
    private double height;
    private double weight;
    private String sport;
    private List<String> fitnessGoals;
    private List<String> injuries;
    private double bodyFatPercent;
    private double fitnessLevel;
    private double sleepHours;
    private double waterIntake;
    private String activityLevel;
    private String trainingFrequency;
    private String stressLevel;
    private String energyLevel;

    public HealthAnalysisRequest() {}

    public int getAge() { return age; }
    public void setAge(int age) { this.age = age; }

    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }

    public double getHeight() { return height; }
    public void setHeight(double height) { this.height = height; }

    public double getWeight() { return weight; }
    public void setWeight(double weight) { this.weight = weight; }

    public String getSport() { return sport; }
    public void setSport(String sport) { this.sport = sport; }

    public List<String> getFitnessGoals() { return fitnessGoals; }
    public void setFitnessGoals(List<String> fitnessGoals) { this.fitnessGoals = fitnessGoals; }

    public List<String> getInjuries() { return injuries; }
    public void setInjuries(List<String> injuries) { this.injuries = injuries; }

    public double getBodyFatPercent() { return bodyFatPercent; }
    public void setBodyFatPercent(double bodyFatPercent) { this.bodyFatPercent = bodyFatPercent; }

    public double getFitnessLevel() { return fitnessLevel; }
    public void setFitnessLevel(double fitnessLevel) { this.fitnessLevel = fitnessLevel; }

    public double getSleepHours() { return sleepHours; }
    public void setSleepHours(double sleepHours) { this.sleepHours = sleepHours; }

    public double getWaterIntake() { return waterIntake; }
    public void setWaterIntake(double waterIntake) { this.waterIntake = waterIntake; }

    public String getActivityLevel() { return activityLevel; }
    public void setActivityLevel(String activityLevel) { this.activityLevel = activityLevel; }

    public String getTrainingFrequency() { return trainingFrequency; }
    public void setTrainingFrequency(String trainingFrequency) { this.trainingFrequency = trainingFrequency; }

    public String getStressLevel() { return stressLevel; }
    public void setStressLevel(String stressLevel) { this.stressLevel = stressLevel; }

    public String getEnergyLevel() { return energyLevel; }
    public void setEnergyLevel(String energyLevel) { this.energyLevel = energyLevel; }
}
