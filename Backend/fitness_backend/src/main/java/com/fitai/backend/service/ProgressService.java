package com.fitai.backend.service;

import com.fitai.backend.dto.BodyComposition;
import com.fitai.backend.dto.StrengthMetrics;
import com.fitai.backend.dto.TrainingHeatmap;
import com.fitai.backend.model.ProgressSnapshot;
import com.fitai.backend.repository.ProgressSnapshotRepository;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ProgressService {

    private final SecureRandom random = new SecureRandom();
    private final ProgressSnapshotRepository progressSnapshotRepository;

    public ProgressService(ProgressSnapshotRepository progressSnapshotRepository) {
        this.progressSnapshotRepository = progressSnapshotRepository;
    }

    public StrengthMetrics getStrengthMetrics() {
        List<String> labels = List.of("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul");
        List<Integer> benchPress = List.of(60, 65, 67, 70, 72, 75, 80);
        List<Integer> squat = List.of(80, 85, 90, 92, 95, 100, 105);
        List<Integer> deadlift = List.of(100, 105, 110, 112, 118, 120, 130);
        List<Integer> overheadPress = List.of(35, 38, 40, 42, 42, 45, 48);

        return new StrengthMetrics(labels, benchPress, squat, deadlift, overheadPress);
    }

    public BodyComposition getBodyComposition() {
        List<String> labels = List.of("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul");
        List<Double> weight = List.of(75.0, 74.0, 74.0, 73.0, 72.0, 71.5, 72.0);
        List<Double> bodyFat = List.of(22.0, 21.0, 20.5, 20.0, 19.0, 18.5, 18.0);
        List<Double> muscleMass = List.of(55.0, 55.0, 55.0, 55.0, 55.0, 55.0, 55.0);

        return new BodyComposition(labels, weight, bodyFat, muscleMass);
    }

    public List<TrainingHeatmap> getTrainingHeatmap() {
        List<TrainingHeatmap> heatmap = new ArrayList<>();
        LocalDate now = LocalDate.now();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");

        for (int i = 90; i >= 0; i--) {
            LocalDate date = now.minusDays(i);
            int dayOfWeek = date.getDayOfWeek().getValue();
            
            int intensity;
            String type;

            if (dayOfWeek == 7) {
                intensity = 0;
                type = "rest";
            } else if (dayOfWeek == 3 || dayOfWeek == 6) {
                intensity = random.nextDouble() > 0.3 ? 1 : 2;
                type = "active_recovery";
            } else {
                intensity = random.nextInt(3) + 2;
                type = "workout";
            }

            heatmap.add(new TrainingHeatmap(date.format(formatter), intensity, type));
        }

        return heatmap;
    }

    public Map<String, Object> getConsistencyData() {
        List<String> labels = List.of("Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6", "Week 7", "Week 8");
        List<Integer> workoutDays = List.of(4, 5, 3, 5, 6, 4, 5, 5);
        List<Integer> targetDays = List.of(5, 5, 5, 5, 6, 5, 5, 5);

        Map<String, Object> data = new HashMap<>();
        data.put("labels", labels);
        data.put("workoutDays", workoutDays);
        data.put("targetDays", targetDays);

        return data;
    }

    public Map<String, Object> getNutritionAdherence() {
        List<String> labels = List.of("Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6", "Week 7", "Week 8");
        List<Integer> adherence = List.of(72, 78, 75, 82, 85, 80, 88, 85);

        Map<String, Object> data = new HashMap<>();
        data.put("labels", labels);
        data.put("adherence", adherence);

        return data;
    }

    public List<ProgressSnapshot> getProgressSnapshots() {
        List<ProgressSnapshot> snapshots = progressSnapshotRepository.findAllByOrderByDateAsc();
        if (snapshots.isEmpty()) {
            LocalDate now = LocalDate.now();
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");

            for (int i = 6; i >= 0; i--) {
                LocalDate d = now.minusMonths(i);
                ProgressSnapshot p = new ProgressSnapshot(
                        d.format(formatter),
                        72.0 + (6.0 - i) * 0.3 - 1.8,
                        18.0 + (6.0 - i) * 0.5 - 3.0,
                        (int)(60.0 - (6.0 - i) * 5 + 30),
                        60 + i * 3,
                        70 + random.nextInt(15),
                        65 + random.nextInt(20)
                );
                progressSnapshotRepository.save(p);
                snapshots.add(p);
            }
        }
        return snapshots;
    }

    public Map<String, Object> getPerformanceGrowth() {
        List<String> labels = List.of("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul");
        List<Integer> performance = List.of(45, 52, 58, 63, 68, 74, 80);

        Map<String, Object> data = new HashMap<>();
        data.put("labels", labels);
        data.put("performance", performance);

        return data;
    }
}
