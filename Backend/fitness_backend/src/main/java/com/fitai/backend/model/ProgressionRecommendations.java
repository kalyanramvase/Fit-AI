package com.fitai.backend.model;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class ProgressionRecommendations {

    @Column(length = 500)
    private String increaseSets;
    @Column(length = 500)
    private String increaseReps;
    @Column(length = 500)
    private String increaseIntensity;
    @Column(length = 500)
    private String recovery;

    public ProgressionRecommendations() {
    }

    public ProgressionRecommendations(String increaseSets, String increaseReps, String increaseIntensity, String recovery) {
        this.increaseSets = increaseSets;
        this.increaseReps = increaseReps;
        this.increaseIntensity = increaseIntensity;
        this.recovery = recovery;
    }

    public String getIncreaseSets() {
        return increaseSets;
    }

    public void setIncreaseSets(String increaseSets) {
        this.increaseSets = increaseSets;
    }

    public String getIncreaseReps() {
        return increaseReps;
    }

    public void setIncreaseReps(String increaseReps) {
        this.increaseReps = increaseReps;
    }

    public String getIncreaseIntensity() {
        return increaseIntensity;
    }

    public void setIncreaseIntensity(String increaseIntensity) {
        this.increaseIntensity = increaseIntensity;
    }

    public String getRecovery() {
        return recovery;
    }

    public void setRecovery(String recovery) {
        this.recovery = recovery;
    }
}
