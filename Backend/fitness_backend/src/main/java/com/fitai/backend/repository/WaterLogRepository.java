package com.fitai.backend.repository;

import com.fitai.backend.model.WaterLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface WaterLogRepository extends JpaRepository<WaterLog, String> {
    Optional<WaterLog> findByDate(String date);
}
