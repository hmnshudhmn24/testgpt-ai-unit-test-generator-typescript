import express from 'express';
import dotenv from 'dotenv';
import { generateTestForFile } from './openai';

dotenv.config();
const app = express();
app.use(express.json());

app.post('/generate', async (req, res) => {
  const { code } = req.body;
  if (!code) return res.status(400).json({ error: 'Missing code' });

  try {
    const testCode = await generateTestForFile(code);
    res.json({ testCode });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));