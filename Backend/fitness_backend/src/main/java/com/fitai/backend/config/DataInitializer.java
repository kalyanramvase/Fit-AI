package com.fitai.backend.config;

import com.fitai.backend.model.DailyLog;
import com.fitai.backend.model.Injury;
import com.fitai.backend.model.Meal;
import com.fitai.backend.model.User;
import com.fitai.backend.model.UserProfile;
import com.fitai.backend.model.WorkoutModule;
import com.fitai.backend.model.WorkoutProgram;
import com.fitai.backend.repository.DailyLogRepository;
import com.fitai.backend.repository.MealRepository;
import com.fitai.backend.repository.UserProfileRepository;
import com.fitai.backend.repository.UserRepository;
import com.fitai.backend.repository.WorkoutProgramRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.concurrent.ThreadLocalRandom;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final String DEFAULT_USER_PASSWORD = "demoPassword123!";
    private static final String DEMO_EMAIL = "demo@fitness.com";
    private static final String DEMO_NAME = "Demo User";
    private static final String DEMO_USER_ID = "user-001";
    private static final String DEMO_MEMBER_SINCE = "2026-01-15";
    private static final String DEMO_UNITS = "metric";

    private final UserRepository userRepository;
    private final UserProfileRepository userProfileRepository;
    private final WorkoutProgramRepository workoutProgramRepository;
    private final MealRepository mealRepository;
    private final DailyLogRepository dailyLogRepository;

    public DataInitializer(
            UserRepository userRepository,
            UserProfileRepository userProfileRepository,
            WorkoutProgramRepository workoutProgramRepository,
            MealRepository mealRepository,
            DailyLogRepository dailyLogRepository) {
        this.userRepository = userRepository;
        this.userProfileRepository = userProfileRepository;
        this.workoutProgramRepository = workoutProgramRepository;
        this.mealRepository = mealRepository;
        this.dailyLogRepository = dailyLogRepository;
    }

    @Override
    public void run(String... args) {
        seedUserAndProfile();
        seedWorkoutPrograms();
        seedTodayMeals();
        seedDailyLogs();
    }

    private void seedUserAndProfile() {
        if (userRepository.findById(DEMO_EMAIL).isEmpty()) {
            User user = new User(DEMO_EMAIL, DEMO_NAME, DEFAULT_USER_PASSWORD);
            userRepository.save(user);
        }

        if (userProfileRepository.findById(DEMO_USER_ID).isEmpty()) {
            UserProfile up = new UserProfile();
            up.setId(DEMO_USER_ID);
            up.setName(DEMO_NAME);
            up.setEmail(DEMO_EMAIL);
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
            up.setMemberSince(DEMO_MEMBER_SINCE);
            up.setUnits(DEMO_UNITS);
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
                log.setUserId(DEMO_USER_ID);
                log.setDate(date.format(formatter));
                log.setWeight(72.0 - (30 - i) * 0.05);
                log.setSleepHours(6.5 + ThreadLocalRandom.current().nextDouble() * 2);
                log.setSleepQuality(sleepQualities[i % sleepQualities.length]);
                log.setHeartRate(65 + ThreadLocalRandom.current().nextInt(15));
                log.setHrv(55 + ThreadLocalRandom.current().nextInt(20));
                log.setBloodPressure("120/80");
                log.setMood(moods[i % moods.length]);
                log.setNotes("Self-seeded historical day log.");
                log.setWaterGlasses(5 + ThreadLocalRandom.current().nextInt(6));
                log.setWorkoutCompleted(ThreadLocalRandom.current().nextBoolean());
                log.setMealsLogged(2 + ThreadLocalRandom.current().nextInt(3));
                log.setCaloriesConsumed(1800 + ThreadLocalRandom.current().nextInt(600));
                log.setStepsCount(5000 + ThreadLocalRandom.current().nextInt(7000));

                dailyLogRepository.save(log);
            }
        }
    }
}
