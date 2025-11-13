interface LLMRequest {
  message: string;
  userId?: string;
  sessionId?: string;
}

interface LLMResponse {
  response: string;
  sessionId: string;
  userId: string;
  timestamp: number;
}

interface SessionResponse {
  sessionId: string;
  userId: string;
}

export class LLMService {
  private baseUrl: string;

  constructor(baseUrl: string = 'http://localhost:7070') {
    this.baseUrl = baseUrl;
  }

  async chat(message: string, userId?: string): Promise<LLMResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          userId: userId || 'default-user',
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || `LLM service error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to communicate with LLM service: ${error.message}`);
      }
      throw new Error('Failed to communicate with LLM service');
    }
  }

  async query(message: string, userId?: string): Promise<LLMResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/api/agent/query`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          userId: userId || 'default-user',
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || `LLM service error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to communicate with LLM service: ${error.message}`);
      }
      throw new Error('Failed to communicate with LLM service');
    }
  }

  async createSession(userId: string): Promise<SessionResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/api/session?userId=${userId}`, {
        method: 'POST',
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || `LLM service error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to create session: ${error.message}`);
      }
      throw new Error('Failed to create session');
    }
  }

  async healthCheck(): Promise<{ status: string; service: string }> {
    try {
      const response = await fetch(`${this.baseUrl}/health`);

      if (!response.ok) {
        throw new Error(`Health check failed: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`LLM service health check failed: ${error.message}`);
      }
      throw new Error('LLM service health check failed');
    }
  }
}
