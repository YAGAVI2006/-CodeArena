package com.codearena.backend.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.List;

@Data
@Document(collection = "problems")
public class Problem {
    @Id
    private String id;
    private String title;
    private String description;
    private String difficulty; // "Easy", "Medium", "Hard"
    private int points;
    private String initialCode;
    
    private List<TestCase> testCases;
    
    @Data
    public static class TestCase {
        private String input;
        private String expectedOutput;
        private boolean isHidden;
    }
}
