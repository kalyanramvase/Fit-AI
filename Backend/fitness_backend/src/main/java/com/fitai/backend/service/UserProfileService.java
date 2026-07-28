package com.fitai.backend.service;

import com.fitai.backend.model.UserProfile;
import com.fitai.backend.repository.UserProfileRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Optional;

@Service
public class UserProfileService {

    private static final String DEFAULT_USER_ID = "user-001";
    private static final String DEFAULT_NAME = "Demo User";
    private static final String DEFAULT_EMAIL = "demo@fitness.com";
    private static final String DEFAULT_MEMBER_SINCE = "2026-01-15";
    private static final String DEFAULT_UNITS = "metric";

    private final UserProfileRepository userProfileRepository;

    public UserProfileService(UserProfileRepository userProfileRepository) {
        this.userProfileRepository = userProfileRepository;
    }

    public UserProfile getProfile() {
        Optional<UserProfile> profile = userProfileRepository.findById(DEFAULT_USER_ID);
        return profile.orElseGet(() -> {
            UserProfile fallback = createFallbackProfile();
            return userProfileRepository.save(fallback);
        });
    }

    public UserProfile updateProfile(UserProfile updatedProfile) {
        UserProfile existing = userProfileRepository.findById(DEFAULT_USER_ID).orElseGet(this::createFallbackProfile);
        
        existing.setName(updatedProfile.getName());
        existing.setEmail(updatedProfile.getEmail());
        existing.setAvatar(updatedProfile.getAvatar() != null ? updatedProfile.getAvatar() : existing.getAvatar());
        existing.setAge(updatedProfile.getAge() > 0 ? updatedProfile.getAge() : existing.getAge());
        existing.setGender(updatedProfile.getGender() != null ? updatedProfile.getGender() : existing.getGender());
        existing.setHeight(updatedProfile.getHeight() > 0 ? updatedProfile.getHeight() : existing.getHeight());
        existing.setWeight(updatedProfile.getWeight() > 0 ? updatedProfile.getWeight() : existing.getWeight());
        existing.setBodyFatPercent(updatedProfile.getBodyFatPercent() > 0 ? updatedProfile.getBodyFatPercent() : existing.getBodyFatPercent());
        existing.setSport(updatedProfile.getSport() != null ? updatedProfile.getSport() : existing.getSport());
        existing.setSportIcon(updatedProfile.getSportIcon() != null ? updatedProfile.getSportIcon() : existing.getSportIcon());
        existing.setGoals(updatedProfile.getGoals() != null ? updatedProfile.getGoals() : existing.getGoals());
        
        if (updatedProfile.getInjuries() != null) {
            if (existing.getInjuries() == null) {
                existing.setInjuries(new ArrayList<>());
            }
            existing.getInjuries().clear();
            existing.getInjuries().addAll(updatedProfile.getInjuries());
        }
        
        existing.setFitnessLevel(updatedProfile.getFitnessLevel() >= 0 ? updatedProfile.getFitnessLevel() : existing.getFitnessLevel());
        existing.setUnits(updatedProfile.getUnits() != null ? updatedProfile.getUnits() : existing.getUnits());
        existing.setOnboarded(updatedProfile.isOnboarded());
        existing.setCompetitionMode(updatedProfile.isCompetitionMode());
        existing.setDailyWaterTarget(updatedProfile.getDailyWaterTarget() > 0 ? updatedProfile.getDailyWaterTarget() : existing.getDailyWaterTarget());
        existing.setDailyCalorieTarget(updatedProfile.getDailyCalorieTarget() > 0 ? updatedProfile.getDailyCalorieTarget() : existing.getDailyCalorieTarget());

        return userProfileRepository.save(existing);
    }

    private UserProfile createFallbackProfile() {
        UserProfile up = new UserProfile();
        up.setId(DEFAULT_USER_ID);
        up.setName(DEFAULT_NAME);
        up.setEmail(DEFAULT_EMAIL);
        up.setAvatar("D");
        up.setAge(25);
        up.setGender("male");
        up.setHeight(175);
        up.setWeight(72);
        up.setBodyFatPercent(18);
        up.setSport("Gym / Bodybuilding");
        up.setSportIcon("fitness_center");
        up.setFitnessLevel(60);
        up.setMemberSince(DEFAULT_MEMBER_SINCE);
        up.setUnits(DEFAULT_UNITS);
        up.setOnboarded(false);
        up.setCompetitionMode(false);
        up.setDailyWaterTarget(3000);
        up.setDailyCalorieTarget(2200);
        return up;
    }
}
