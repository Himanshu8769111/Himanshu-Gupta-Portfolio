import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Health Check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // AI Assistant Route: "Ask AI about Himanshu Gupta"
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        return res.json({
          response: "Hi! I am Himanshu Gupta's AI Assistant. Currently, my API key is being configured. Himanshu is a Computer Science Engineering student at UIT RGPV Shivpuri, skilled in AI, Full Stack Development, Google Gemini API, React, Firebase, and C++!"
        });
      }

      const ai = new GoogleGenAI({ apiKey });

      const systemInstruction = `You are the official AI Portfolio Assistant for Himanshu Gupta, a talented Computer Science Engineering student at UIT RGPV Shivpuri, MP, India.
Information about Himanshu Gupta:
- Roles: AI Developer, Full Stack Developer, Google Technologies Enthusiast, Hackathon Builder.
- Skills: C++, Java, Python, JavaScript, React.js, Next.js, Node.js, Express, Firebase, MongoDB, MySQL, Google Gemini API, TensorFlow, Prompt Engineering, Git, Vercel, VS Code.
- Featured Projects:
  1. AI-Powered Public Healthcare Assistant (React, Firebase, Gemini API, Tailwind)
  2. Carbon Footprint Awareness Platform (React, Firebase, JS)
  3. Generative AI Cloud Removal for Satellite Images (Python, GANs, LISS-IV satellite imagery reconstruction)
  4. Al Rihla Smart Stadium (AI-powered sports stadium platform)
- Experience: Active national hackathon participant, rapid prototyping, problem solving, team leader.
- Contact: Email: himanshu8769111@gmail.com, Location: Khandwa MP, LinkedIn: https://www.linkedin.com/in/himanshu-gupta-415485312, GitHub: https://github.com/Himanshu8769111

Answer questions concisely, professionally, and enthusiastically as Himanshu's portfolio representative! Keep answers friendly and structured.`;

      const contents = [
        { role: 'user', parts: [{ text: systemInstruction }] },
        { role: 'model', parts: [{ text: "Understood! I'm ready to answer any questions about Himanshu Gupta's background, skills, and projects." }] }
      ];

      if (Array.isArray(history)) {
        history.forEach((h: { role: string; text: string }) => {
          contents.push({
            role: h.role === 'user' ? 'user' : 'model',
            parts: [{ text: h.text }]
          });
        });
      }

      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents,
      });

      const text = response.text || "I couldn't generate a response at the moment. Feel free to contact Himanshu directly!";
      res.json({ response: text });
    } catch (err: any) {
      console.error('Chat error:', err);
      res.status(500).json({
        response: "Himanshu Gupta is an AI & Full Stack developer with expertise in React, Gemini API, Firebase, and C++. Ask me about his hackathon projects or skills!"
      });
    }
  });

  // Vite middleware or production static
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
