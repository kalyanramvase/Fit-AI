package com.fitai.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "daily_logs")
public class DailyLog {

    @Id
    private String id;
    private String userId;
    private String date; // YYYY-MM-DD
    private double weight;
    private double sleepHours;
    private String sleepQuality; // excellent, good, fair, poor
    private int heartRate;
    private int hrv;
    private String bloodPressure;
    private String mood;
    private String notes;
    private int waterGlasses;
    private boolean workoutCompleted;
    private int mealsLogged;
    private int caloriesConsumed;
    private int stepsCount;

    public DailyLog() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public double getWeight() {
        return weight;
    }

    public void setWeight(double weight) {
        this.weight = weight;
    }

    public double getSleepHours() {
        return sleepHours;
    }

    public void setSleepHours(double sleepHours) {
        this.sleepHours = sleepHours;
    }

    public String getSleepQuality() {
        return sleepQuality;
    }

    public void setSleepQuality(String sleepQuality) {
        this.sleepQuality = sleepQuality;
    }

    public int getHeartRate() {
        return heartRate;
    }

    public void setHeartRate(int heartRate) {
        this.heartRate = heartRate;
    }

    public int getHrv() {
        return hrv;
    }

    public void setHrv(int hrv) {
        this.hrv = hrv;
    }

    public String getBloodPressure() {
        return bloodPressure;
    }

    public void setBloodPressure(String bloodPressure) {
        this.bloodPressure = bloodPressure;
    }

    public String getMood() {
        return mood;
    }

    public void setMood(String mood) {
        this.mood = mood;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public int getWaterGlasses() {
        return waterGlasses;
    }

    public void setWaterGlasses(int waterGlasses) {
        this.waterGlasses = waterGlasses;
    }

    public boolean isWorkoutCompleted() {
        return workoutCompleted;
    }

    public void setWorkoutCompleted(boolean workoutCompleted) {
        this.workoutCompleted = workoutCompleted;
    }

    public int getMealsLogged() {
        return mealsLogged;
    }

    public void setMealsLogged(int mealsLogged) {
        this.mealsLogged = mealsLogged;
    }

    public int getCaloriesConsumed() {
        return caloriesConsumed;
    }

    public void setCaloriesConsumed(int caloriesConsumed) {
        this.caloriesConsumed = caloriesConsumed;
    }

    public int getStepsCount() {
        return stepsCount;
    }

    public void setStepsCount(int stepsCount) {
        this.stepsCount = stepsCount;
    }
}
