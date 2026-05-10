# Codespaces Docker Environment Configuration
Copy the content below into a file named `.env` in the `Final/` directory to run the project in GitHub Codespaces.

> [!IMPORTANT]
> Ensure you replace the URL segment `studious-adventure-q6qv5jq4wvpf9pgq` with your actual Codespace name found in your browser's address bar.

```env
# Database & Auth
GEMINI_API_KEY=your_gemini_api_key_here
BETTER_AUTH_SECRET=super-secret-development-key-1234
BETTER_AUTH_URL=https://studious-adventure-q6qv5jq4wvpf9pgq-3000.app.github.dev

# Frontend & CORS
NEXT_PUBLIC_APP_URL=https://studious-adventure-q6qv5jq4wvpf9pgq-3000.app.github.dev
NEXT_PUBLIC_AI_API_URL=https://studious-adventure-q6qv5jq4wvpf9pgq-5000.app.github.dev/api
CORS_ORIGIN=https://studious-adventure-q6qv5jq4wvpf9pgq-3000.app.github.dev
```
