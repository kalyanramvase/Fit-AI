package com.fitai.backend.dto;

import java.util.List;

public class WorkoutPlanRequest {
    private int age;
    private String gender;
    private double height;
    private double weight;
    private String sport;
    private List<String> fitnessGoals;
    private List<String> injuries;
    private double bodyFatPercent;
    private double fitnessLevel;
    private int trainingDaysPerWeek;
    private String workoutDuration;
    private String availableEquipment;
    private String trainingPreference;
    private List<String> focusAreas;

    public WorkoutPlanRequest() {}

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

    public int getTrainingDaysPerWeek() { return trainingDaysPerWeek; }
    public void setTrainingDaysPerWeek(int trainingDaysPerWeek) { this.trainingDaysPerWeek = trainingDaysPerWeek; }

    public String getWorkoutDuration() { return workoutDuration; }
    public void setWorkoutDuration(String workoutDuration) { this.workoutDuration = workoutDuration; }

    public String getAvailableEquipment() { return availableEquipment; }
    public void setAvailableEquipment(String availableEquipment) { this.availableEquipment = availableEquipment; }

    public String getTrainingPreference() { return trainingPreference; }
    public void setTrainingPreference(String trainingPreference) { this.trainingPreference = trainingPreference; }

    public List<String> getFocusAreas() { return focusAreas; }
    public void setFocusAreas(List<String> focusAreas) { this.focusAreas = focusAreas; }
}
