package com.fitai.backend.repository;

import com.fitai.backend.model.DailyLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DailyLogRepository extends JpaRepository<DailyLog, String> {
    Optional<DailyLog> findByDate(String date);
    List<DailyLog> findByUserIdOrderByDateDesc(String userId);
}
