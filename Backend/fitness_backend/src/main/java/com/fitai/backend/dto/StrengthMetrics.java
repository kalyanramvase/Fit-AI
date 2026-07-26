package com.fitai.backend.dto;

import java.util.List;

public class StrengthMetrics {
    private List<String> labels;
    private List<Integer> benchPress;
    private List<Integer> squat;
    private List<Integer> deadlift;
    private List<Integer> overheadPress;

    public StrengthMetrics() {
    }

    public StrengthMetrics(List<String> labels, List<Integer> benchPress, List<Integer> squat, List<Integer> deadlift, List<Integer> overheadPress) {
        this.labels = labels;
        this.benchPress = benchPress;
        this.squat = squat;
        this.deadlift = deadlift;
        this.overheadPress = overheadPress;
    }

    public List<String> getLabels() {
        return labels;
    }

    public void setLabels(List<String> labels) {
        this.labels = labels;
    }

    public List<Integer> getBenchPress() {
        return benchPress;
    }

    public void setBenchPress(List<Integer> benchPress) {
        this.benchPress = benchPress;
    }

    public List<Integer> getSquat() {
        return squat;
    }

    public void setSquat(List<Integer> squat) {
        this.squat = squat;
    }

    public List<Integer> getDeadlift() {
        return deadlift;
    }

    public void setDeadlift(List<Integer> deadlift) {
        this.deadlift = deadlift;
    }

    public List<Integer> getOverheadPress() {
        return overheadPress;
    }

    public void setOverheadPress(List<Integer> overheadPress) {
        this.overheadPress = overheadPress;
    }
}
