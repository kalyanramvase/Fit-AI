package com.fitai.backend.service;

import com.fitai.backend.dto.LoginResponse;
import com.fitai.backend.model.User;
import com.fitai.backend.model.UserProfile;
import com.fitai.backend.repository.UserRepository;
import com.fitai.backend.repository.UserProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserProfileRepository userProfileRepository;

    public LoginResponse authenticate(String email, String password) {
        Optional<User> existingUser = userRepository.findById(email);
        User user;
        if (existingUser.isEmpty()) {
            user = new User(email, "Demo User", password != null ? password : "password");
            userRepository.save(user);

            // Create default profile if not exists
            Optional<UserProfile> profile = userProfileRepository.findById("user-001");
            if (profile.isEmpty()) {
                UserProfile up = new UserProfile();
                up.setId("user-001");
                up.setName(user.getName());
                up.setEmail(user.getEmail());
                up.setAvatar("D");
                up.setAge(25);
                up.setGender("male");
                up.setHeight(175);
                up.setWeight(72);
                up.setBodyFatPercent(18);
                up.setSport("Running");
                up.setSportIcon("directions_run");
                up.setGoals(new ArrayList<>(List.of("Muscle Gain", "General Fitness")));
                up.setFitnessLevel(60);
                up.setMemberSince("2026-01-15");
                up.setUnits("metric");
                up.setOnboarded(true);
                up.setCompetitionMode(false);
                up.setDailyWaterTarget(3000);
                up.setDailyCalorieTarget(2200);
                userProfileRepository.save(up);
            }
        } else {
            user = existingUser.get();
        }

        String token = "demo-jwt-token-for-" + user.getEmail();
        return new LoginResponse(user, token);
    }
}
