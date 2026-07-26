package com.fitai.backend.config;

import com.fitai.backend.model.*;
import com.fitai.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserProfileRepository userProfileRepository;

    @Autowired
    private WorkoutProgramRepository workoutProgramRepository;

    @Autowired
    private MealRepository mealRepository;

    @Autowired
    private DailyLogRepository dailyLogRepository;

    @Override
    public void run(String... args) throws Exception {
        seedUserAndProfile();
        seedWorkoutPrograms();
        seedTodayMeals();
        seedDailyLogs();
    }

    private void seedUserAndProfile() {
        if (userRepository.findById("demo@fitness.com").isEmpty()) {
            User user = new User("demo@fitness.com", "Demo User", "password");
            userRepository.save(user);
        }

        if (userProfileRepository.findById("user-001").isEmpty()) {
            UserProfile up = new UserProfile();
            up.setId("user-001");
            up.setName("Demo User");
            up.setEmail("demo@fitness.com");
            up.setAvatar("D");
            up.setAge(25);
            up.setGender("male");
            up.setHeight(175);
            up.setWeight(72);
            up.setBodyFatPercent(18);
            up.setSport("Gym / Bodybuilding");
            up.setSportIcon("fitness_center");
            up.setGoals(new ArrayList<>(List.of("Muscle Gain", "General Fitness")));
            
            // Seed a sample recovery injury
            Injury inj = new Injury("inj-001", "Shoulder", "mild", "Rotator cuff strain", "2026-07-10", true);
            up.setInjuries(new ArrayList<>(List.of(inj)));
            
            up.setFitnessLevel(65);
            up.setMemberSince("2026-01-15");
            up.setUnits("metric");
            up.setOnboarded(true);
            up.setCompetitionMode(false);
            up.setDailyWaterTarget(3000);
            up.setDailyCalorieTarget(2200);
            
            userProfileRepository.save(up);
        }
    }

    private void seedWorkoutPrograms() {
        if (workoutProgramRepository.count() == 0) {
            // Program 1: Full Body HIIT
            WorkoutProgram prog1 = new WorkoutProgram();
            prog1.setId("1");
            prog1.setTitle("Full Body HIIT");
            prog1.setDifficulty("Intermediate");
            prog1.setDuration("45 min");

            WorkoutModule mod1 = new WorkoutModule();
            mod1.setId("m1");
            mod1.setName("Burpees");
            mod1.setSets(3);
            mod1.setReps(15);
            mod1.setVideoUrl("https://fitai-video-assets.s3.us-east-1.amazonaws.com/videos/burpees_instruction.mp4");

            WorkoutModule mod2 = new WorkoutModule();
            mod2.setId("m2");
            mod2.setName("Mountain Climbers");
            mod2.setSets(3);
            mod2.setReps(30);
            mod2.setVideoUrl("https://fitai-video-assets.s3.us-east-1.amazonaws.com/videos/mountain_climbers_instruction.mp4");

            prog1.setModules(new ArrayList<>(List.of(mod1, mod2)));
            workoutProgramRepository.save(prog1);

            // Program 2: Core Strength
            WorkoutProgram prog2 = new WorkoutProgram();
            prog2.setId("2");
            prog2.setTitle("Core Strength");
            prog2.setDifficulty("Beginner");
            prog2.setDuration("20 min");

            WorkoutModule mod3 = new WorkoutModule();
            mod3.setId("m3");
            mod3.setName("Crunches");
            mod3.setSets(3);
            mod3.setReps(20);

            WorkoutModule mod4 = new WorkoutModule();
            mod4.setId("m4");
            mod4.setName("Plank");
            mod4.setSets(3);
            mod4.setReps(60);

            prog2.setModules(new ArrayList<>(List.of(mod3, mod4)));
            workoutProgramRepository.save(prog2);
        }
    }

    private void seedTodayMeals() {
        if (mealRepository.count() == 0) {
            mealRepository.save(new Meal("1", "Breakfast", "Oatmeal & Eggs", 450, 25, 50, 15));
            mealRepository.save(new Meal("2", "Lunch", "Chicken Salad", 550, 45, 20, 30));
            mealRepository.save(new Meal("3", "Dinner", "Salmon & Quinoa", 650, 40, 60, 25));
        }
    }

    private void seedDailyLogs() {
        if (dailyLogRepository.count() == 0) {
            LocalDate now = LocalDate.now();
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
            String[] moods = {"Excellent", "Good", "Average", "Good", "Excellent"};
            String[] sleepQualities = {"good", "excellent", "fair", "good", "excellent"};

            for (int i = 30; i >= 0; i--) {
                LocalDate date = now.minusDays(i);
                DailyLog log = new DailyLog();
                log.setId("log-" + (30 - i));
                log.setUserId("user-001");
                log.setDate(date.format(formatter));
                log.setWeight(72.0 - (30 - i) * 0.05);
                log.setSleepHours(6.5 + Math.random() * 2);
                log.setSleepQuality(sleepQualities[i % sleepQualities.length]);
                log.setHeartRate((int) (65 + Math.random() * 15));
                log.setHrv((int) (55 + Math.random() * 20));
                log.setBloodPressure("120/80");
                log.setMood(moods[i % moods.length]);
                log.setNotes("Self-seeded historical day log.");
                log.setWaterGlasses((int) (5 + Math.random() * 6));
                log.setWorkoutCompleted(Math.random() > 0.4);
                log.setMealsLogged((int) (2 + Math.random() * 3));
                log.setCaloriesConsumed((int) (1800 + Math.random() * 600));
                log.setStepsCount((int) (5000 + Math.random() * 7000));

                dailyLogRepository.save(log);
            }
        }
    }
}
