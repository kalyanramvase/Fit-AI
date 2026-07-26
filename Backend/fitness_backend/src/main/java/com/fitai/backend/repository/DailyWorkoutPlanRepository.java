package com.fitai.backend.repository;

import com.fitai.backend.model.DailyWorkoutPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface DailyWorkoutPlanRepository extends JpaRepository<DailyWorkoutPlan, String> {
    Optional<DailyWorkoutPlan> findByDate(String date);
}
