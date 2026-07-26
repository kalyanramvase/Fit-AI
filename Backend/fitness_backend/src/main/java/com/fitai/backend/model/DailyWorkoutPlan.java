package com.fitai.backend.model;

import jakarta.persistence.CascadeType;
import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Embedded;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "daily_workout_plans")
public class DailyWorkoutPlan {

    @Id
    private String id;
    private String date; // YYYY-MM-DD
    private String focusArea;
    private String focusIcon;
    private int totalDuration;
    private int caloriesBurn;

    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JoinColumn(name = "workout_plan_id")
    private List<Exercise> exercises = new ArrayList<>();

    private boolean completed;
    private String sport;
    private String goal;

    @Column(length = 1000)
    private String warmup;
    @Column(length = 1000)
    private String cooldown;

    private int trainingDaysPerWeek;
    private String workoutDurationRange;
    private String trainingPreference;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "plan_focus_areas", joinColumns = @JoinColumn(name = "plan_id"))
    @Column(name = "focus_area_name")
    private List<String> focusAreas = new ArrayList<>();

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "plan_equipment", joinColumns = @JoinColumn(name = "plan_id"))
    @Column(name = "equipment_name")
    private List<String> equipment = new ArrayList<>();

    private String planName;
    private String trainingLevel;

    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JoinColumn(name = "parent_plan_id")
    private List<WeeklyScheduleDay> weeklySchedule = new ArrayList<>();

    @Embedded
    private WarmupDetail warmupDetail;

    @Embedded
    private CooldownDetail cooldownDetail;

    @Embedded
    private WorkoutPlanSummary summary;

    @Embedded
    private InjurySafetyPrecautions safety;

    @Embedded
    private ProgressionRecommendations progression;

    @Column(length = 2000)
    private String aiCoachSummary;

    public DailyWorkoutPlan() {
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

    public String getFocusArea() {
        return focusArea;
    }

    public void setFocusArea(String focusArea) {
        this.focusArea = focusArea;
    }

    public String getFocusIcon() {
        return focusIcon;
    }

    public void setFocusIcon(String focusIcon) {
        this.focusIcon = focusIcon;
    }

    public int getTotalDuration() {
        return totalDuration;
    }

    public void setTotalDuration(int totalDuration) {
        this.totalDuration = totalDuration;
    }

    public int getCaloriesBurn() {
        return caloriesBurn;
    }

    public void setCaloriesBurn(int caloriesBurn) {
        this.caloriesBurn = caloriesBurn;
    }

    public List<Exercise> getExercises() {
        return exercises;
    }

    public void setExercises(List<Exercise> exercises) {
        this.exercises = exercises;
    }

    public boolean isCompleted() {
        return completed;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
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

    public String getWarmup() {
        return warmup;
    }

    public void setWarmup(String warmup) {
        this.warmup = warmup;
    }

    public String getCooldown() {
        return cooldown;
    }

    public void setCooldown(String cooldown) {
        this.cooldown = cooldown;
    }

    public int getTrainingDaysPerWeek() {
        return trainingDaysPerWeek;
    }

    public void setTrainingDaysPerWeek(int trainingDaysPerWeek) {
        this.trainingDaysPerWeek = trainingDaysPerWeek;
    }

    public String getWorkoutDurationRange() {
        return workoutDurationRange;
    }

    public void setWorkoutDurationRange(String workoutDurationRange) {
        this.workoutDurationRange = workoutDurationRange;
    }

    public String getTrainingPreference() {
        return trainingPreference;
    }

    public void setTrainingPreference(String trainingPreference) {
        this.trainingPreference = trainingPreference;
    }

    public List<String> getFocusAreas() {
        return focusAreas;
    }

    public void setFocusAreas(List<String> focusAreas) {
        this.focusAreas = focusAreas;
    }

    public List<String> getEquipment() {
        return equipment;
    }

    public void setEquipment(List<String> equipment) {
        this.equipment = equipment;
    }

    public String getPlanName() {
        return planName;
    }

    public void setPlanName(String planName) {
        this.planName = planName;
    }

    public String getTrainingLevel() {
        return trainingLevel;
    }

    public void setTrainingLevel(String trainingLevel) {
        this.trainingLevel = trainingLevel;
    }

    public List<WeeklyScheduleDay> getWeeklySchedule() {
        return weeklySchedule;
    }

    public void setWeeklySchedule(List<WeeklyScheduleDay> weeklySchedule) {
        this.weeklySchedule = weeklySchedule;
    }

    public WarmupDetail getWarmupDetail() {
        return warmupDetail;
    }

    public void setWarmupDetail(WarmupDetail warmupDetail) {
        this.warmupDetail = warmupDetail;
    }

    public CooldownDetail getCooldownDetail() {
        return cooldownDetail;
    }

    public void setCooldownDetail(CooldownDetail cooldownDetail) {
        this.cooldownDetail = cooldownDetail;
    }

    public WorkoutPlanSummary getSummary() {
        return summary;
    }

    public void setSummary(WorkoutPlanSummary summary) {
        this.summary = summary;
    }

    public InjurySafetyPrecautions getSafety() {
        return safety;
    }

    public void setSafety(InjurySafetyPrecautions safety) {
        this.safety = safety;
    }

    public ProgressionRecommendations getProgression() {
        return progression;
    }

    public void setProgression(ProgressionRecommendations progression) {
        this.progression = progression;
    }

    public String getAiCoachSummary() {
        return aiCoachSummary;
    }

    public void setAiCoachSummary(String aiCoachSummary) {
        this.aiCoachSummary = aiCoachSummary;
    }
}
