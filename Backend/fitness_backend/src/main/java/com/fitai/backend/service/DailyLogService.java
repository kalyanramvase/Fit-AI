package com.fitai.backend.service;

import com.fitai.backend.model.DailyLog;
import com.fitai.backend.repository.DailyLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class DailyLogService {

    @Autowired
    private DailyLogRepository dailyLogRepository;

    public List<DailyLog> getAllLogs() {
        return dailyLogRepository.findByUserIdOrderByDateDesc("user-001");
    }

    public DailyLog addLog(DailyLog log) {
        if (log.getId() == null || log.getId().trim().isEmpty()) {
            log.setId("log-" + UUID.randomUUID().toString());
        }
        log.setUserId("user-001");
        return dailyLogRepository.save(log);
    }
}
