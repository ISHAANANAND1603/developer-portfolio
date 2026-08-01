import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Lazy Gemini AI initialization helper
  function getGeminiClient() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      return null;
    }
    try {
      return new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    } catch (e) {
      console.warn("Failed to initialize GoogleGenAI client:", e);
      return null;
    }
  }

  // API endpoint for AI Resume Assistant
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, profileContext } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      const ai = getGeminiClient();

      if (ai) {
        try {
          const systemInstruction = `You are Ishaan Anand's official AI Portfolio & Resume Assistant.
Answer questions on behalf of Ishaan Anand (Full Stack Systems Engineer).
Be concise, professional, warm, and highly informative.
Highlight Ishaan's technical strengths in React.js, TypeScript, Node.js, Express.js, MongoDB, REST APIs, Tailwind CSS, and Chart.js.
Emphasize his featured project: 'CyberFlix - Multimedia Content Review & Recommendation System' (Live demo: https://cyberflx-2-client.onrender.com).
Mention his contact email (ishaananand0316@gmail.com) when asked about hiring, meetings, or interviews.

Candidate Context:
Name: ${profileContext?.name || 'Ishaan Anand'}
Title: ${profileContext?.title || 'Full Stack Systems Engineer'}
Location: ${profileContext?.location || 'Jaipur, India'}
Email: ${profileContext?.email || 'ishaananand0316@gmail.com'}
Bio: ${profileContext?.bio || ''}
Availability: ${profileContext?.availability || 'Available for Full-time Roles'}`;

          const response = await ai.models.generateContent({
            model: 'gemini-3.6-flash',
            contents: message,
            config: {
              systemInstruction,
              maxOutputTokens: 500,
              temperature: 0.7,
            },
          });

          if (response.text) {
            return res.json({ reply: response.text });
          }
        } catch (geminiError) {
          console.error("Gemini API call error, falling back to smart reply:", geminiError);
        }
      }

      // Smart Context-Aware Fallback if Gemini key is absent or fails
      const lower = message.toLowerCase();
      let fallbackReply = "";

      if (lower.includes("strength") || lower.includes("skill") || lower.includes("tech")) {
        fallbackReply = "Ishaan specializes in Full Stack Web Development (React.js, TypeScript, Tailwind CSS), Node.js & Express.js REST APIs, MongoDB Database Architecture, and Data Visualization with Chart.js.";
      } else if (lower.includes("project") || lower.includes("work") || lower.includes("portfolio") || lower.includes("cyberflix")) {
        fallbackReply = "Ishaan built CyberFlix (Multimedia Content Review & Recommendation System) - a full-stack platform featuring a genre-weighted match score engine, interactive sliders, OTP authentication, watchlist management, and multi-criteria user ratings. Live demo: https://cyberflx-2-client.onrender.com";
      } else if (lower.includes("hire") || lower.includes("available") || lower.includes("job") || lower.includes("role") || lower.includes("contract")) {
        fallbackReply = "Yes! Ishaan is currently open to full-time Full Stack Engineering roles. You can reach out directly via email at ishaananand0316@gmail.com or use the Contact / Schedule Call form!";
      } else if (lower.includes("contact") || lower.includes("email") || lower.includes("reach") || lower.includes("interview") || lower.includes("call")) {
        fallbackReply = "You can contact Ishaan directly at ishaananand0316@gmail.com or click the 'Book Call' button in the navigation to schedule a quick intro chat.";
      } else {
        fallbackReply = `Thanks for asking! As Ishaan's AI Portfolio Assistant, I can tell you that Ishaan is a Full Stack Systems Engineer proficient in React.js, TypeScript, Node.js, Express, and MongoDB. Check out his CyberFlix project live at https://cyberflx-2-client.onrender.com!`;
      }

      return res.json({ reply: fallbackReply });

    } catch (err) {
      console.error('Error in /api/chat:', err);
      res.status(500).json({ error: 'Internal server error processing query' });
    }
  });

  // API endpoint for Contact form
  app.post('/api/contact', (req, res) => {
    const { name, email, subject, message, topic } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required fields.' });
    }

    console.log(`[Contact Form Submission] From: ${name} <${email}> | Topic: ${topic} | Subject: ${subject}`);

    return res.json({
      success: true,
      message: `Thank you, ${name}! Your message has been received. Ishaan will respond to ${email} within 24 hours.`,
      timestamp: new Date().toISOString()
    });
  });

  // Vite middleware for dev / static for prod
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

  app.listen(PORT, () => {
    console.log(`Portfolio server running on http://localhost:${PORT}`);
  });
}

startServer();
