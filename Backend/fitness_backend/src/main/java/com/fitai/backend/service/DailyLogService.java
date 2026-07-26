package com.fitai.backend.service;

import com.fitai.backend.model.DailyLog;
import com.fitai.backend.repository.DailyLogRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class DailyLogService {

    private static final String DEFAULT_USER_ID = "user-001";
    private final DailyLogRepository dailyLogRepository;

    public DailyLogService(DailyLogRepository dailyLogRepository) {
        this.dailyLogRepository = dailyLogRepository;
    }

    public List<DailyLog> getAllLogs() {
        return dailyLogRepository.findByUserIdOrderByDateDesc(DEFAULT_USER_ID);
    }

    public DailyLog addLog(DailyLog log) {
        if (log.getId() == null || log.getId().isBlank()) {
            log.setId("log-" + UUID.randomUUID());
        }
        log.setUserId(DEFAULT_USER_ID);
        return dailyLogRepository.save(log);
    }
}
