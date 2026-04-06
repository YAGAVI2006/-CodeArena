package com.codearena.backend.controller;

import com.codearena.backend.model.User;
import com.codearena.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaderboard")
@RequiredArgsConstructor
public class LeaderboardController {

    private final UserRepository userRepository;
    private final SimpMessagingTemplate messagingTemplate;

    // Fetch initial leaderboard via REST
    @GetMapping
    public List<User> getLeaderboard() {
        return userRepository.findAll(Sort.by(Sort.Direction.DESC, "score"));
    }

    // Client sends an update here to trigger a broadcast
    @MessageMapping("/updateScore")
    @SendTo("/topic/leaderboard")
    public List<User> broadcastUpdate() {
        return userRepository.findAll(Sort.by(Sort.Direction.DESC, "score"));
    }
}
