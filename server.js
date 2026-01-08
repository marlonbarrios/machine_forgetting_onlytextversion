import express from 'express';
import cors from 'cors';
import Replicate from 'replicate';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Check for either REPLICATE_API_TOKEN or VITE_REPLICATE_API_TOKEN
const apiToken = process.env.REPLICATE_API_TOKEN || process.env.VITE_REPLICATE_API_TOKEN;

if (!apiToken) {
  console.error('ERROR: REPLICATE_API_TOKEN or VITE_REPLICATE_API_TOKEN is not set in .env file!');
  process.exit(1);
}

const replicate = new Replicate({
  auth: apiToken
});

app.post('/api/generate', async (req, res) => {
  try {
    const { prompt } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const input = {
      top_p: 1,
      prompt: prompt,
      max_tokens: 1024,
      temperature: 0.1,
      presence_penalty: 0,
      frequency_penalty: 0
    };

    let generatedText = '';
    
    // Stream the response
    for await (const event of replicate.stream("openai/gpt-oss-20b", { input })) {
      generatedText += event.toString();
    }

    res.json({ text: generatedText });
  } catch (error) {
    console.error('Error generating text:', error);
    res.status(500).json({ error: error.message || 'Failed to generate text' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

