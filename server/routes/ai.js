const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const axios = require('axios');

// @route   POST api/ai/coach
// @desc    Get AI feedback on code
// @access  Private
router.post('/coach', auth, async (req, res) => {
    const { code, language, error } = req.body;
  
    try {
        const prompt = `You are an expert AI programming coach. Analyze the following ${language} code. 
        Provide a concise explanation of what the code does, and suggest improvements or highlight any bugs.
        If there's an error message provided, explain how to fix it.
        
        Code:
        ${code}

        ${error ? 'Error message: ' + error : ''}
        `;
        
        // This assumes using direct openai package or axios to openai
        const response = await axios.post('https://api.openai.com/v1/chat/completions', {
            model: "gpt-3.5-turbo",
            messages: [{ "role": "user", "content": prompt }]
        }, {
            headers: {
                'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
                'Content-Type': 'application/json'
            }
        });

        res.json({ feedback: response.data.choices[0].message.current });

    } catch (err) {
        console.error(err.response ? err.response.data : err.message);
        // Fallback for demo purposes if API key is invalid
        res.json({ feedback: "AI Coach offline. Please ensure your OpenAI API Key is configured in the backend .env file." });
    }
});

module.exports = router;
