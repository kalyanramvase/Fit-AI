package com.fitai.backend.dto;

public class TrainingHeatmap {
    private String date; // YYYY-MM-DD
    private int intensity; // 0-4
    private String type; // workout, rest, active_recovery

    public TrainingHeatmap() {
    }

    public TrainingHeatmap(String date, int intensity, String type) {
        this.date = date;
        this.intensity = intensity;
        this.type = type;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public int getIntensity() {
        return intensity;
    }

    public void setIntensity(int intensity) {
        this.intensity = intensity;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }
}
