# ECHO — AI Portfolio Assistant (Phase 4)

FastAPI backend for the ECHO assistant. Scaffolding is added in Phase 4:

- `POST /api/echo/stream` — SSE streaming chat endpoint
- Structured knowledge base built from `src/data/*`
- Embedding-based retrieval (pgvector)
- OpenRouter model integration via server-side key
- Rate limiting, request validation, CORS configuration

No API keys ever ship to the frontend.

Environment variables (backend/.env):

```
OPENROUTER_API_KEY=
DATABASE_URL=
EMBEDDING_MODEL=
CHAT_MODEL=
ALLOWED_ORIGINS=http://localhost:3000
```
