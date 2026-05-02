# Complete Guide to Running the AI Health Diagnostic System

This guide provides step-by-step instructions for getting the AI Health Diagnostic System up and running. It addresses the recent issues you faced with `docker-compose` and Prisma.

## Why Did the Previous Commands Fail?

1. **Docker Compose Error (`failed to read dockerfile`)**: 
   The `docker-compose up --build` command failed because the AI agent that originally scaffolded the project didn't generate the `Dockerfile` for the `client` and `server` folders. *(I have proactively created these missing Dockerfiles for you in the background!)*
   
2. **Prisma Error (`The datasource property url is no longer supported`)**:
   When you ran `npx prisma migrate dev` inside the `server` folder, you hadn't run `npm install` first. Because of this, `npx` temporarily downloaded the absolute latest version of Prisma (v7.8.0) which has breaking changes compared to the version your project was scaffolded for (v5.6.0). Running `npm install` first ensures `npx` uses the correct, compatible local version.

---

## 🛠️ Step 1: Environment Variables

Before starting the services, we need to set up the environment variables.

1. Create a `.env` file inside the `Final/ai-health-system/server/` directory.
2. Add the following contents to it:

```env
# Server .env file
GEMINI_API_KEY="your_gemini_api_key_here"
DATABASE_URL="postgresql://user:password@localhost:5432/health_db"
```
*(Note: Use `localhost` here so you can run Prisma migrations from your host machine. The Docker container will override this with its own internal network URL when running the server).*

## 🐳 Step 2: Start the Project with Docker Compose

Now that the missing Dockerfiles are in place, you can start the entire stack (Database, Backend, Frontend, and AI Service).

1. Open your terminal and navigate to the project root:
   ```bash
   cd "e:\Git_WIP\3. University repositories\b1t.SPDD.Ai-Health-Diagnostic-System-spdd-Lab\Final\ai-health-system"
   ```
2. Run Docker Compose:
   ```bash
   docker-compose up --build -d
   ```
   *(The `-d` flag runs it in detached mode so you can continue using the terminal).*

You can check if everything is running correctly by using `docker-compose ps`.

## 🗄️ Step 3: Run Database Migrations (Fixing the Prisma Error)

Once the database container is up and running (from the previous step), you need to initialize the PostgreSQL database schema.

1. Navigate to the `server` directory:
   ```bash
   cd "e:\Git_WIP\3. University repositories\b1t.SPDD.Ai-Health-Diagnostic-System-spdd-Lab\Final\ai-health-system\server"
   ```
2. **Crucial Step**: Install the exact dependencies specified in your `package.json` to prevent Prisma version mismatch errors:
   ```bash
   npm install
   ```
3. Run the Prisma migration:
   ```bash
   npx prisma migrate dev --name init
   ```
   *This command connects to the PostgreSQL database running on `localhost:5432` and applies the schema to the database.*

## 🚀 Step 4: Access the Application

Once everything is built and migrations are applied, the system will be available at the following URLs:

- **React Frontend**: [http://localhost:3000](http://localhost:3000)
- **Node.js Orchestrator (Backend)**: [http://localhost:5000](http://localhost:5000)
- **FastAPI AI Service**: [http://localhost:8000](http://localhost:8000)
- **PostgreSQL Database**: `localhost:5432`

## 💡 Troubleshooting

- **If the Client container fails to start:** Ensure you don't have another React app running on port 3000.
- **If you need to view logs:** Use `docker-compose logs -f client` or `docker-compose logs -f server`.
- **To stop the project:** Run `docker-compose down` from the `ai-health-system` folder.
