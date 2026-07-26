package com.fitai.backend.repository;

import com.fitai.backend.model.FoodLogEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FoodLogEntryRepository extends JpaRepository<FoodLogEntry, String> {
    List<FoodLogEntry> findByDate(String date);
}
