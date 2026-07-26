package com.fitai.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "injuries")
public class Injury {

    @Id
    private String id;
    private String bodyPart;
    private String severity; // mild, moderate, severe
    private String description;
    private String dateReported;
    private boolean isActive;

    public Injury() {
    }

    public Injury(String id, String bodyPart, String severity, String description, String dateReported, boolean isActive) {
        this.id = id;
        this.bodyPart = bodyPart;
        this.severity = severity;
        this.description = description;
        this.dateReported = dateReported;
        this.isActive = isActive;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getBodyPart() {
        return bodyPart;
    }

    public void setBodyPart(String bodyPart) {
        this.bodyPart = bodyPart;
    }

    public String getSeverity() {
        return severity;
    }

    public void setSeverity(String severity) {
        this.severity = severity;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getDateReported() {
        return dateReported;
    }

    public void setDateReported(String dateReported) {
        this.dateReported = dateReported;
    }

    public boolean isActive() {
        return isActive;
    }

    public void setActive(boolean active) {
        isActive = active;
    }
}
