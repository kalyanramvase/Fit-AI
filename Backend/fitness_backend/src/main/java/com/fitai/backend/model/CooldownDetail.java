package com.fitai.backend.model;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class CooldownDetail {

    private String cooldownName;
    private String cooldownDuration;
    
    @Column(length = 1000)
    private String cooldownInstructions;

    public CooldownDetail() {
    }

    public CooldownDetail(String cooldownName, String cooldownDuration, String cooldownInstructions) {
        this.cooldownName = cooldownName;
        this.cooldownDuration = cooldownDuration;
        this.cooldownInstructions = cooldownInstructions;
    }

    public String getCooldownName() {
        return cooldownName;
    }

    public void setCooldownName(String cooldownName) {
        this.cooldownName = cooldownName;
    }

    public String getCooldownDuration() {
        return cooldownDuration;
    }

    public void setCooldownDuration(String cooldownDuration) {
        this.cooldownDuration = cooldownDuration;
    }

    public String getCooldownInstructions() {
        return cooldownInstructions;
    }

    public void setCooldownInstructions(String cooldownInstructions) {
        this.cooldownInstructions = cooldownInstructions;
    }
}
