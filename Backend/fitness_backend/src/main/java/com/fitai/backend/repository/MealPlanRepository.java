package com.fitai.backend.repository;

import com.fitai.backend.model.MealPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface MealPlanRepository extends JpaRepository<MealPlan, String> {
    Optional<MealPlan> findByDate(String date);
}
