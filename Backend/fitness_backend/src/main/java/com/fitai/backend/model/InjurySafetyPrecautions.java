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
public class InjurySafetyPrecautions {

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "plan_safety_precautions", joinColumns = @JoinColumn(name = "plan_id"))
    @Column(name = "precaution")
    private List<String> precautions = new ArrayList<>();

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "plan_safety_exercises_to_avoid", joinColumns = @JoinColumn(name = "plan_id"))
    @Column(name = "exercise_to_avoid")
    private List<String> exercisesToAvoid = new ArrayList<>();

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "plan_safety_alternatives", joinColumns = @JoinColumn(name = "plan_id"))
    @Column(name = "safe_alternative")
    private List<String> safeAlternatives = new ArrayList<>();

    @Column(length = 1000)
    private String formGuidance;

    public InjurySafetyPrecautions() {
    }

    public List<String> getPrecautions() {
        return precautions;
    }

    public void setPrecautions(List<String> precautions) {
        this.precautions = precautions;
    }

    public List<String> getExercisesToAvoid() {
        return exercisesToAvoid;
    }

    public void setExercisesToAvoid(List<String> exercisesToAvoid) {
        this.exercisesToAvoid = exercisesToAvoid;
    }

    public List<String> getSafeAlternatives() {
        return safeAlternatives;
    }

    public void setSafeAlternatives(List<String> safeAlternatives) {
        this.safeAlternatives = safeAlternatives;
    }

    public String getFormGuidance() {
        return formGuidance;
    }

    public void setFormGuidance(String formGuidance) {
        this.formGuidance = formGuidance;
    }
}
