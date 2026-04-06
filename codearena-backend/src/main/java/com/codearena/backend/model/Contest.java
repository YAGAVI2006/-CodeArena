package com.codearena.backend.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Document(collection = "contests")
public class Contest {
    @Id
    private String id;
    
    private String title;
    private List<String> problemIds;
    private List<String> participants; // User IDs
    
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    
    private boolean isActive;
}
