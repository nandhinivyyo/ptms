package com.ptms.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ptms.dto.LeaderboardDTO;
import com.ptms.model.Attempt;
import com.ptms.repository.AttemptRepository;

@Service
public class LeaderboardService {

    @Autowired
    private AttemptRepository attemptRepository;

    public List<LeaderboardDTO> getLeaderboardForTest(Long testId) {

        List<Attempt> attempts =
                attemptRepository.findLeaderboardByTest(testId);

        return attempts.stream()
                .map(a -> new LeaderboardDTO(
                        a.getStudent().getId(),
                        a.getStudent().getName(),
                        a.getStudent().getDepartment(),
                        a.getStudent().getYear(),
                        a.getScore(),
                        a.getCheatingCount(),
                        a.getCheatingCount() >= 3 // 🔥 disqualified rule
                ))
                .collect(Collectors.toList());
    }
}
