package com.fitai.backend.model;

import jakarta.persistence.CascadeType;
import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "meal_plans")
public class MealPlan {

    @Id
    private String id;
    private String date; // YYYY-MM-DD

    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JoinColumn(name = "breakfast_plan_id")
    private List<MealItem> breakfast = new ArrayList<>();

    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JoinColumn(name = "m_snack_plan_id")
    private List<MealItem> morningSnack = new ArrayList<>();

    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JoinColumn(name = "lunch_plan_id")
    private List<MealItem> lunch = new ArrayList<>();

    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JoinColumn(name = "a_snack_plan_id")
    private List<MealItem> afternoonSnack = new ArrayList<>();

    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JoinColumn(name = "dinner_plan_id")
    private List<MealItem> dinner = new ArrayList<>();

    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JoinColumn(name = "e_snack_plan_id")
    private List<MealItem> extraSnack = new ArrayList<>();

    private int totalCalories;
    private int totalProtein;
    private int totalCarbs;
    private int totalFat;
    private int totalFiber;

    private String sport;
    private String goal;
    private boolean isRecoveryPlan;

    private String foodPreference;
    private int mealsPerDay;
    private String cookingTime;
    private String budget;
    private double dailyWater;

    @Column(length = 2000)
    private String dietitianInsights;
    @Column(length = 1000)
    private String hydrationGuidance;
    @Column(length = 1000)
    private String aiSummary;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "meal_plan_allergies", joinColumns = @JoinColumn(name = "plan_id"))
    @Column(name = "allergy")
    private List<String> allergies = new ArrayList<>();

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "meal_plan_restrictions", joinColumns = @JoinColumn(name = "plan_id"))
    @Column(name = "restriction")
    private List<String> dietaryRestrictions = new ArrayList<>();

    public MealPlan() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public List<MealItem> getBreakfast() {
        return breakfast;
    }

    public void setBreakfast(List<MealItem> breakfast) {
        this.breakfast = breakfast;
    }

    public List<MealItem> getMorningSnack() {
        return morningSnack;
    }

    public void setMorningSnack(List<MealItem> morningSnack) {
        this.morningSnack = morningSnack;
    }

    public List<MealItem> getLunch() {
        return lunch;
    }

    public void setLunch(List<MealItem> lunch) {
        this.lunch = lunch;
    }

    public List<MealItem> getAfternoonSnack() {
        return afternoonSnack;
    }

    public void setAfternoonSnack(List<MealItem> afternoonSnack) {
        this.afternoonSnack = afternoonSnack;
    }

    public List<MealItem> getDinner() {
        return dinner;
    }

    public void setDinner(List<MealItem> dinner) {
        this.dinner = dinner;
    }

    public List<MealItem> getExtraSnack() {
        return extraSnack;
    }

    public void setExtraSnack(List<MealItem> extraSnack) {
        this.extraSnack = extraSnack;
    }

    public int getTotalCalories() {
        return totalCalories;
    }

    public void setTotalCalories(int totalCalories) {
        this.totalCalories = totalCalories;
    }

    public int getTotalProtein() {
        return totalProtein;
    }

    public void setTotalProtein(int totalProtein) {
        this.totalProtein = totalProtein;
    }

    public int getTotalCarbs() {
        return totalCarbs;
    }

    public void setTotalCarbs(int totalCarbs) {
        this.totalCarbs = totalCarbs;
    }

    public int getTotalFat() {
        return totalFat;
    }

    public void setTotalFat(int totalFat) {
        this.totalFat = totalFat;
    }

    public int getTotalFiber() {
        return totalFiber;
    }

    public void setTotalFiber(int totalFiber) {
        this.totalFiber = totalFiber;
    }

    public String getSport() {
        return sport;
    }

    public void setSport(String sport) {
        this.sport = sport;
    }

    public String getGoal() {
        return goal;
    }

    public void setGoal(String goal) {
        this.goal = goal;
    }

    public boolean isRecoveryPlan() {
        return isRecoveryPlan;
    }

    public void setRecoveryPlan(boolean recoveryPlan) {
        isRecoveryPlan = recoveryPlan;
    }

    public String getFoodPreference() {
        return foodPreference;
    }

    public void setFoodPreference(String foodPreference) {
        this.foodPreference = foodPreference;
    }

    public int getMealsPerDay() {
        return mealsPerDay;
    }

    public void setMealsPerDay(int mealsPerDay) {
        this.mealsPerDay = mealsPerDay;
    }

    public String getCookingTime() {
        return cookingTime;
    }

    public void setCookingTime(String cookingTime) {
        this.cookingTime = cookingTime;
    }

    public String getBudget() {
        return budget;
    }

    public void setBudget(String budget) {
        this.budget = budget;
    }

    public double getDailyWater() {
        return dailyWater;
    }

    public void setDailyWater(double dailyWater) {
        this.dailyWater = dailyWater;
    }

    public String getDietitianInsights() {
        return dietitianInsights;
    }

    public void setDietitianInsights(String dietitianInsights) {
        this.dietitianInsights = dietitianInsights;
    }

    public String getHydrationGuidance() {
        return hydrationGuidance;
    }

    public void setHydrationGuidance(String hydrationGuidance) {
        this.hydrationGuidance = hydrationGuidance;
    }

    public String getAiSummary() {
        return aiSummary;
    }

    public void setAiSummary(String aiSummary) {
        this.aiSummary = aiSummary;
    }

    public List<String> getAllergies() {
        return allergies;
    }

    public void setAllergies(List<String> allergies) {
        this.allergies = allergies;
    }

    public List<String> getDietaryRestrictions() {
        return dietaryRestrictions;
    }

    public void setDietaryRestrictions(List<String> dietaryRestrictions) {
        this.dietaryRestrictions = dietaryRestrictions;
    }
}
