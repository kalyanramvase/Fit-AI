package com.fitai.backend.service;

import com.fitai.backend.dto.FitnessStats;
import org.springframework.stereotype.Service;

@Service
public class FitnessService {

    public FitnessStats getOverviewStats() {
        return new FitnessStats(8540, 1240, 72, 45);
    }
}
