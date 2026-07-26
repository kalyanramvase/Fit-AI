package com.fitai.backend.model;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class WarmupDetail {

    private String warmupName;
    private String warmupDuration;
    
    @Column(length = 1000)
    private String warmupInstructions;

    public WarmupDetail() {
    }

    public WarmupDetail(String warmupName, String warmupDuration, String warmupInstructions) {
        this.warmupName = warmupName;
        this.warmupDuration = warmupDuration;
        this.warmupInstructions = warmupInstructions;
    }

    public String getWarmupName() {
        return warmupName;
    }

    public void setWarmupName(String warmupName) {
        this.warmupName = warmupName;
    }

    public String getWarmupDuration() {
        return warmupDuration;
    }

    public void setWarmupDuration(String warmupDuration) {
        this.warmupDuration = warmupDuration;
    }

    public String getWarmupInstructions() {
        return warmupInstructions;
    }

    public void setWarmupInstructions(String warmupInstructions) {
        this.warmupInstructions = warmupInstructions;
    }
}
