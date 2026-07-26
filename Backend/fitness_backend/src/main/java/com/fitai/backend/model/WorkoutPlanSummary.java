package com.fitai.backend.model;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Embeddable;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import java.util.ArrayList;
import java.util.List;

@Embeddable
public class WorkoutPlanSummary {

    private int totalWorkoutDuration;
    private int totalExercises;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "plan_summary_muscle_groups", joinColumns = @JoinColumn(name = "plan_id"))
    @Column(name = "muscle_group")
    private List<String> targetMuscleGroups = new ArrayList<>();

    private String estimatedIntensity;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "plan_summary_equipment", joinColumns = @JoinColumn(name = "plan_id"))
    @Column(name = "equipment_item")
    private List<String> equipmentUsed = new ArrayList<>();

    public WorkoutPlanSummary() {
    }

    public int getTotalWorkoutDuration() {
        return totalWorkoutDuration;
    }

    public void setTotalWorkoutDuration(int totalWorkoutDuration) {
        this.totalWorkoutDuration = totalWorkoutDuration;
    }

    public int getTotalExercises() {
        return totalExercises;
    }

    public void setTotalExercises(int totalExercises) {
        this.totalExercises = totalExercises;
    }

    public List<String> getTargetMuscleGroups() {
        return targetMuscleGroups;
    }

    public void setTargetMuscleGroups(List<String> targetMuscleGroups) {
        this.targetMuscleGroups = targetMuscleGroups;
    }

    public String getEstimatedIntensity() {
        return estimatedIntensity;
    }

    public void setEstimatedIntensity(String estimatedIntensity) {
        this.estimatedIntensity = estimatedIntensity;
    }

    public List<String> getEquipmentUsed() {
        return equipmentUsed;
    }

    public void setEquipmentUsed(List<String> equipmentUsed) {
        this.equipmentUsed = equipmentUsed;
    }
}
