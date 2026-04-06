package com.codearena.backend.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@Document(collection = "submissions")
public class Submission {
    @Id
    private String id;
    
    private String userId;
    private String problemId;
    
    private String sourceCode;
    private String language;
    
    private String status; // "Passed", "Failed", "Compilation Error"
    
    private double aiScore;
    private String aiFeedback;
    
    private LocalDateTime submittedAt = LocalDateTime.now();
}
