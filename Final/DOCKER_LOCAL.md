# Local Docker Environment Configuration
Copy the content below into a file named `.env` in the `Final/` directory to run the project on your local machine.

```env
# Database & Auth
GEMINI_API_KEY=your_gemini_api_key_here
BETTER_AUTH_SECRET=super-secret-development-key-1234
BETTER_AUTH_URL=http://localhost:3000

# Frontend & CORS
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_AI_API_URL=http://localhost:5000/api
CORS_ORIGIN=http://localhost:3000
```
