import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { LLMService } from './services/llmService';

dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 3000;
const llmServiceUrl = process.env.LLM_SERVICE_URL || 'http://localhost:7070';

// Middleware
app.use(cors());
app.use(express.json());

// Initialize LLM service
const llmService = new LLMService(llmServiceUrl);

// Health check endpoint
app.get('/health', async (req: Request, res: Response) => {
  try {
    const llmHealth = await llmService.healthCheck();
    res.json({
      status: 'healthy',
      service: 'api-gateway',
      llmService: llmHealth,
    });
  } catch (error) {
    res.status(503).json({
      status: 'degraded',
      service: 'api-gateway',
      error: error instanceof Error ? error.message : 'LLM service unavailable',
    });
  }
});

// Chat endpoint - send message to LLM
app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const { message, userId } = req.body;

    if (!message || typeof message !== 'string' || message.trim() === '') {
      res.status(400).json({
        error: 'Bad Request',
        message: 'Message is required and must be a non-empty string',
      });
      return;
    }

    const response = await llmService.chat(message, userId);
    res.json(response);
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: error instanceof Error ? error.message : 'Failed to process chat request',
    });
  }
});

// Agent query endpoint - alternative way to query the agent
app.post('/api/agent/query', async (req: Request, res: Response) => {
  try {
    const { message, userId } = req.body;

    if (!message || typeof message !== 'string' || message.trim() === '') {
      res.status(400).json({
        error: 'Bad Request',
        message: 'Message is required and must be a non-empty string',
      });
      return;
    }

    const response = await llmService.query(message, userId);
    res.json(response);
  } catch (error) {
    console.error('Query error:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: error instanceof Error ? error.message : 'Failed to process query',
    });
  }
});

// Session management endpoint
app.post('/api/session', async (req: Request, res: Response) => {
  try {
    const { userId } = req.body;

    if (!userId || typeof userId !== 'string') {
      res.status(400).json({
        error: 'Bad Request',
        message: 'userId is required and must be a string',
      });
      return;
    }

    const session = await llmService.createSession(userId);
    res.json(session);
  } catch (error) {
    console.error('Session creation error:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: error instanceof Error ? error.message : 'Failed to create session',
    });
  }
});

// Streaming chat endpoint (placeholder for future implementation)
app.post('/api/chat/stream', async (req: Request, res: Response) => {
  res.status(501).json({
    error: 'Not Implemented',
    message: 'Streaming is not yet implemented',
  });
});

// Root endpoint
app.get('/', (req: Request, res: Response) => {
  res.json({
    service: 'API Gateway',
    version: '1.0.0',
    endpoints: {
      health: 'GET /health',
      chat: 'POST /api/chat',
      query: 'POST /api/agent/query',
      session: 'POST /api/session',
      stream: 'POST /api/chat/stream (not implemented)',
    },
  });
});

// Error handling middleware
app.use((err: Error, req: Request, res: Response) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: 'An unexpected error occurred',
  });
});

// Start server
app.listen(port, () => {
  console.log(`API Gateway running at http://localhost:${port}`);
  console.log(`LLM Service URL: ${llmServiceUrl}`);
  console.log('\nAvailable endpoints:');
  console.log(`  GET  /health - Health check`);
  console.log(`  POST /api/chat - Send message to LLM`);
  console.log(`  POST /api/agent/query - Query the agent`);
  console.log(`  POST /api/session - Create/get session`);
});
