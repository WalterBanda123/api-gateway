# API Gateway

This API Gateway proxies requests to the LLM service (Java backend) and provides a clean REST API for client applications.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

3. Configure environment variables in `.env`:
```
PORT=3000
LLM_SERVICE_URL=http://localhost:7070
```

## Development

Start in development mode with auto-reload:
```bash
npm run dev
```

## Production

Build and start:
```bash
npm run build
npm start
```

## API Endpoints

### Health Check
```bash
GET /health
```

Returns the health status of both the API gateway and the LLM service.

### Root
```bash
GET /
```

Returns service information and available endpoints.

### Chat with LLM
```bash
POST /api/chat
Content-Type: application/json

{
  "message": "What time is it in New York?",
  "userId": "user123"  // optional
}
```

Response:
```json
{
  "response": "The current time in New York is...",
  "sessionId": "session-id",
  "userId": "user123",
  "timestamp": 1234567890
}
```

### Agent Query
```bash
POST /api/agent/query
Content-Type: application/json

{
  "message": "Your question here",
  "userId": "user123"  // optional
}
```

Same response format as `/api/chat`.

### Create Session
```bash
POST /api/session
Content-Type: application/json

{
  "userId": "user123"
}
```

Response:
```json
{
  "sessionId": "session-id",
  "userId": "user123"
}
```

## Example Usage

Using curl:
```bash
# Health check
curl http://localhost:3000/health

# Send a chat message
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello, what can you do?", "userId": "user123"}'

# Create a session
curl -X POST http://localhost:3000/api/session \
  -H "Content-Type: application/json" \
  -d '{"userId": "user123"}'
```

## Architecture

```
Client → API Gateway (port 3000) → LLM Service (port 7070) → Google Gemini
```

The API Gateway:
- Provides a clean REST API
- Handles validation and error responses
- Proxies requests to the Java LLM service
- Adds CORS support for web clients
- Provides health checks

## Files of Interest
- `tsconfig.json` — TypeScript compiler options
- `src/index.ts` — API Gateway server entrypoint
- `src/services/llmService.ts` — LLM service client
- `dist/` — compiled output (generated after `npm run build`)

