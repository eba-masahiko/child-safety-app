API stub info:
- /api/rinna/classify is referenced from app.jsx as a server-side endpoint for rinna.
- For the static prototype, this endpoint does not exist; classifyWithRinna will fall back to localClassify.
- If you deploy a backend (Firebase Functions / Netlify Functions), implement POST /api/rinna/classify
  to call the rinna (or other) API and return JSON like: { "category": "emergency" }.
