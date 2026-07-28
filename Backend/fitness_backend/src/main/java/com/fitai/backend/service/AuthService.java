package com.fitai.backend.service;

import com.fitai.backend.dto.LoginResponse;
import com.fitai.backend.model.User;
import com.fitai.backend.model.UserProfile;
import com.fitai.backend.repository.UserProfileRepository;
import com.fitai.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class AuthService {

    private static final String DEFAULT_USER_ID = "user-001";
    private static final String DEFAULT_PASSWORD = "demoPassword123!";
    private static final String DEMO_USER_NAME = "Demo User";
    private static final String DEFAULT_MEMBER_SINCE = "2026-01-15";
    private static final String DEFAULT_UNITS = "metric";

    private final UserRepository userRepository;
    private final UserProfileRepository userProfileRepository;

    public AuthService(UserRepository userRepository, UserProfileRepository userProfileRepository) {
        this.userRepository = userRepository;
        this.userProfileRepository = userProfileRepository;
    }

    public LoginResponse authenticate(String email, String password) {
        Optional<User> existingUser = userRepository.findById(email);
        User user;
        if (existingUser.isEmpty()) {
            user = new User(email, DEMO_USER_NAME, password != null ? password : DEFAULT_PASSWORD);
            userRepository.save(user);

            // Create default profile if not exists
            Optional<UserProfile> profile = userProfileRepository.findById(DEFAULT_USER_ID);
            if (profile.isEmpty()) {
                UserProfile up = new UserProfile();
                up.setId(DEFAULT_USER_ID);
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
                up.setMemberSince(DEFAULT_MEMBER_SINCE);
                up.setUnits(DEFAULT_UNITS);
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
