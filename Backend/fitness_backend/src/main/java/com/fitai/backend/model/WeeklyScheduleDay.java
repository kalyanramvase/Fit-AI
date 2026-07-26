package com.fitai.backend.model;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "weekly_schedule_days")
public class WeeklyScheduleDay {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long internalId;

    private int dayNum;
    private String workoutFocus;
    private int workoutDuration;

    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JoinColumn(name = "schedule_day_id")
    private List<Exercise> exercises = new ArrayList<>();

    private boolean isRest;
    private String recoveryRecommendations;

    public WeeklyScheduleDay() {
    }

    public Long getInternalId() {
        return internalId;
    }

    public void setInternalId(Long internalId) {
        this.internalId = internalId;
    }

    public int getDayNum() {
        return dayNum;
    }

    public void setDayNum(int dayNum) {
        this.dayNum = dayNum;
    }

    public String getWorkoutFocus() {
        return workoutFocus;
    }

    public void setWorkoutFocus(String workoutFocus) {
        this.workoutFocus = workoutFocus;
    }

    public int getWorkoutDuration() {
        return workoutDuration;
    }

    public void setWorkoutDuration(int workoutDuration) {
        this.workoutDuration = workoutDuration;
    }

    public List<Exercise> getExercises() {
        return exercises;
    }

    public void setExercises(List<Exercise> exercises) {
        this.exercises = exercises;
    }

    public boolean isRest() {
        return isRest;
    }

    public void setRest(boolean rest) {
        isRest = rest;
    }

    public String getRecoveryRecommendations() {
        return recoveryRecommendations;
    }

    public void setRecoveryRecommendations(String recoveryRecommendations) {
        this.recoveryRecommendations = recoveryRecommendations;
    }
}
