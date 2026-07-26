package com.fitai.backend.dto;

public class FitnessStats {
    private int steps;
    private int caloriesBurned;
    private int heartRate;
    private int activeMinutes;

    public FitnessStats() {
    }

    public FitnessStats(int steps, int caloriesBurned, int heartRate, int activeMinutes) {
        this.steps = steps;
        this.caloriesBurned = caloriesBurned;
        this.heartRate = heartRate;
        this.activeMinutes = activeMinutes;
    }

    public int getSteps() {
        return steps;
    }

    public void setSteps(int steps) {
        this.steps = steps;
    }

    public int getCaloriesBurned() {
        return caloriesBurned;
    }

    public void setCaloriesBurned(int caloriesBurned) {
        this.caloriesBurned = caloriesBurned;
    }

    public int getHeartRate() {
        return heartRate;
    }

    public void setHeartRate(int heartRate) {
        this.heartRate = heartRate;
    }

    public int getActiveMinutes() {
        return activeMinutes;
    }

    public void setActiveMinutes(int activeMinutes) {
        this.activeMinutes = activeMinutes;
    }
}
