package com.fitai.backend.dto;

import java.util.List;

public class MealPlanRequest {
    private int age;
    private String gender;
    private double height;
    private double weight;
    private String sport;
    private List<String> fitnessGoals;
    private List<String> injuries;
    private double bodyFatPercent;
    private double fitnessLevel;
    private String foodPreference;
    private List<String> allergies;
    private List<String> dietaryRestrictions;
    private int mealsPerDay;
    private String cookingTime;
    private String budget;

    public MealPlanRequest() {}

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

    public String getFoodPreference() { return foodPreference; }
    public void setFoodPreference(String foodPreference) { this.foodPreference = foodPreference; }

    public List<String> getAllergies() { return allergies; }
    public void setAllergies(List<String> allergies) { this.allergies = allergies; }

    public List<String> getDietaryRestrictions() { return dietaryRestrictions; }
    public void setDietaryRestrictions(List<String> dietaryRestrictions) { this.dietaryRestrictions = dietaryRestrictions; }

    public int getMealsPerDay() { return mealsPerDay; }
    public void setMealsPerDay(int mealsPerDay) { this.mealsPerDay = mealsPerDay; }

    public String getCookingTime() { return cookingTime; }
    public void setCookingTime(String cookingTime) { this.cookingTime = cookingTime; }

    public String getBudget() { return budget; }
    public void setBudget(String budget) { this.budget = budget; }
}
