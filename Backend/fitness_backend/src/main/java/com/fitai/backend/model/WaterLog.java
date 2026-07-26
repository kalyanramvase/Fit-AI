package com.fitai.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "water_logs")
public class WaterLog {

    @Id
    private String date; // YYYY-MM-DD
    private int glasses;
    private int target;

    public WaterLog() {
    }

    public WaterLog(String date, int glasses, int target) {
        this.date = date;
        this.glasses = glasses;
        this.target = target;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public int getGlasses() {
        return glasses;
    }

    public void setGlasses(int glasses) {
        this.glasses = glasses;
    }

    public int getTarget() {
        return target;
    }

    public void setTarget(int target) {
        this.target = target;
    }
}
