package com.fitai.backend.dto;

import java.util.List;

public class BodyComposition {
    private List<String> labels;
    private List<Double> weight;
    private List<Double> bodyFat;
    private List<Double> muscleMass;

    public BodyComposition() {
    }

    public BodyComposition(List<String> labels, List<Double> weight, List<Double> bodyFat, List<Double> muscleMass) {
        this.labels = labels;
        this.weight = weight;
        this.bodyFat = bodyFat;
        this.muscleMass = muscleMass;
    }

    public List<String> getLabels() {
        return labels;
    }

    public void setLabels(List<String> labels) {
        this.labels = labels;
    }

    public List<Double> getWeight() {
        return weight;
    }

    public void setWeight(List<Double> weight) {
        this.weight = weight;
    }

    public List<Double> getBodyFat() {
        return bodyFat;
    }

    public void setBodyFat(List<Double> bodyFat) {
        this.bodyFat = bodyFat;
    }

    public List<Double> getMuscleMass() {
        return muscleMass;
    }

    public void setMuscleMass(List<Double> muscleMass) {
        this.muscleMass = muscleMass;
    }
}
