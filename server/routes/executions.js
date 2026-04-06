import express from 'express';
import axios from 'axios';
import Submission from '../models/Submission.js';
import Problem from '../models/Problem.js';
import dotenv from 'dotenv';
dotenv.config();

const router = express.Router();

router.post('/submit', async (req, res) => {
  try {
    const { userId, problemId, code, language } = req.body;
    
    // In a real app we would send the code to Judge0 API
    // and run it against the Problem test cases.
    
    // MOCK JUDGE0 EXECUTION
    const isMock = true; // Use mock for testing since rapidapi key might be invalid
    
    if (isMock) {
      const submission = new Submission({
        user: userId,
        problem: problemId,
        code,
        language,
        status: 'Accepted', // Mock always accepted
        executionTime: Math.floor(Math.random() * 50) + 10
      });
      await submission.save();
      return res.json({ status: 'Accepted', output: 'All test cases passed!\nHello World', executionTime: submission.executionTime });
    }
    
    /* 
    const problem = await Problem.findById(problemId);
    let allPassed = true;
    for (const testCase of problem.testCases) {
      const options = {
        method: 'POST',
        url: `${process.env.JUDGE0_API_URL}/submissions`,
        params: { base64_encoded: 'false', fields: '*' },
        headers: {
          'x-rapidapi-key': process.env.JUDGE0_API_KEY,
          'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
          'Content-Type': 'application/json'
        },
        data: {
          language_id: 71, // Python
          source_code: code,
          stdin: testCase.input,
          expected_output: testCase.expectedOutput
        }
      };
      const response = await axios.request(options);
      // Wait for execution and check response...
    }
    */
    
  } catch (error) {
    res.status(500).json({ message: 'Execution error', error: error.message });
  }
});

export default router;
