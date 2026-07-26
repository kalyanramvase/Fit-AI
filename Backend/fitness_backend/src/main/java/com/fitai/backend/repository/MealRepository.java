package com.fitai.backend.repository;

import com.fitai.backend.model.Meal;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MealRepository extends JpaRepository<Meal, String> {
    List<Meal> findByType(String type);
}
