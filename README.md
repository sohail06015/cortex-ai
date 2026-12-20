# Cortex AI

**Cortex AI** is a full-stack AI platform built using a modular, microservice-based architecture. It combines conversational AI, intelligent agent orchestration, authentication, and billing into a unified application.

The platform is designed to provide a scalable foundation for building AI-powered applications while keeping backend responsibilities separated into independent services.

**Live Demo:** https://cortex-ai-frontend-njaz.onrender.com/

---

## Features

- **AI Agent System:** Graph-based agent orchestration for handling complex AI workflows.
- **AI Chat:** Interactive conversational interface for communicating with AI models.
- **Authentication:** Secure user authentication and authorization using Firebase.
- **Billing Service:** Dedicated backend service for billing-related operations.
- **API Gateway:** Centralized entry point that routes requests to the appropriate backend services.
- **Redis Integration:** Shared Redis infrastructure for caching and service coordination.
- **Microservice Architecture:** Independently structured authentication, chat, agent, billing, and gateway services.
- **Modern Frontend:** React-based interface with state management, Markdown rendering, syntax highlighting, and interactive components.
- **Cloud Deployment:** Frontend and backend services deployed independently on Render.

---

## System Architecture

Cortex AI follows a modular microservice architecture in which each service handles a specific responsibility.

```text
                   +----------------------+
                   |     React Client     |
                   |       Frontend       |
                   +----------+-----------+
                              |
                              v
                   +----------------------+
                   |     API Gateway      |
                   |       Port 8000      |
                   +----------+-----------+
                              |
             +----------------+----------------+
             |                |                |
             v                v                v
      +-------------+  +-------------+  +-------------+
      | Auth Service|  | Chat Service|  |Billing Svc. |
      | Port 8001   |  | Port 8002   |  | Port 8004   |
      +-------------+  +------+------+  +-------------+
                              |
                              v
                      +---------------+
                      | Agent Service |
                      |   Port 8003   |
                      +-------+-------+
                              |
                              v
                      +---------------+
                      |     Redis     |
                      | Shared Infra  |
                      +---------------+
```

### Architecture Components

| Component | Responsibility |
|---|---|
| Frontend | Provides the user interface and handles client-side interactions. |
| API Gateway | Routes incoming requests to the appropriate backend service. |
| Auth Service | Handles authentication-related operations and user management. |
| Chat Service | Manages conversational AI functionality. |
| Agent Service | Handles graph-based AI agent workflows and execution. |
| Billing Service | Manages billing-related functionality. |
| Redis | Provides shared caching and data coordination infrastructure. |
| MongoDB Atlas | Provides cloud-hosted database storage for backend services. |

---

## Technology Stack

### Frontend
- React.js
- Redux Toolkit
- React Router
- Axios
- Tailwind CSS
- Framer Motion
- React Markdown
- Monaco Editor
- Syntax Highlighting

### Backend
- Node.js
- Express.js
- JavaScript
- REST APIs
- Microservices Architecture
- API Gateway
- PM2

### AI Integration
- AI/LLM APIs
- Graph-based Agent Orchestration
- Agent Workflows
- Tool-based AI Processing

### Database and Infrastructure
- MongoDB Atlas
- Redis
- Firebase Authentication
- Docker
- Docker Compose
- Render

---

## Project Structure

```text
cortex-ai/
│
├── backend/
│   ├── gateway/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   └── utils/
│   │
│   ├── services/
│   │   ├── agent/
│   │   ├── auth/
│   │   ├── billing/
│   │   └── chat/
│   │
│   ├── shared/
│   │   └── redis/
│   │
│   ├── docker-compose.yml
│   └── ecosystem.config.cjs
│
└── frontend/
    ├── components/
    ├── features/
    ├── hooks/
    ├── pages/
    ├── redux/
    └── utils/
```

---

## How Cortex AI Works

1. Users interact with the application through the React frontend.
2. Frontend requests are sent to the centralized API Gateway.
3. The API Gateway routes requests to the appropriate backend microservice.
4. The Auth Service handles authentication-related operations.
5. The Chat Service manages conversational interactions.
6. When AI agent functionality is required, requests are handled by the Agent Service.
7. The Agent Service executes the required graph-based AI workflows.
8. Redis provides shared infrastructure for caching and service coordination.
9. MongoDB Atlas stores application data.
10. Responses are returned to the frontend through the API Gateway.

---

## Running Locally

### 1. Clone the Repository

```bash
git clone https://github.com/sohail06015/cortex-ai.git
cd cortex-ai
```

### 2. Install Dependencies

Install the frontend dependencies:

```bash
cd frontend
npm install
```

Install the backend dependencies and dependencies for individual services according to their respective `package.json` files.

### 3. Configure Environment Variables

Create the required `.env` files for the frontend, gateway, and backend services.

Configure the necessary environment variables, including:

- MongoDB Atlas connection strings
- Redis connection URL
- Firebase configuration
- AI provider API keys
- Service URLs
- Billing configuration

Never commit environment files containing credentials, API keys, or production secrets.

### 4. Start Redis

If using Docker Compose:

```bash
cd backend
docker compose up -d
```

### 5. Start Backend Services

Start the backend services independently:

- Authentication Service
- Chat Service
- Agent Service
- Billing Service
- API Gateway

Use the start scripts defined in each service's `package.json`.

### 6. Start the Frontend

```bash
cd frontend
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

---

## Deployment

Cortex AI is deployed on Render using independently deployed frontend and backend services.

**Live Application:**

https://cortex-ai-frontend-njaz.onrender.com/

### Deployment Components

| Service | Deployment |
|---|---|
| Frontend | Render Static Site |
| API Gateway | Render Web Service |
| Auth Service | Render Web Service |
| Chat Service | Render Web Service |
| Agent Service | Render Web Service |
| Billing Service | Render Web Service |
| Database | MongoDB Atlas |
| Shared Infrastructure | Redis |

Each backend service is independently deployed and configured through environment variables.

---

## Why Cortex AI?

Traditional AI applications often combine all backend functionality into a single server, making the application harder to maintain as it grows.

Cortex AI follows a modular approach by separating important responsibilities into independent services.

This architecture provides:

- Separation of concerns across backend services.
- Independent service deployment.
- Better maintainability and modularity.
- Centralized API request routing.
- Integration of conversational AI and agent-based workflows.
- Flexibility to extend the platform with additional AI capabilities.

---

## Future Improvements

- [ ] Automated unit and integration testing.
- [ ] CI/CD pipeline integration.
- [ ] API documentation using Swagger/OpenAPI.
- [ ] Enhanced logging and observability.
- [ ] Distributed rate limiting.
- [ ] Additional AI model integrations.
- [ ] Improved service-to-service authentication.
- [ ] Production-grade monitoring.
- [ ] Horizontal service scaling.

---

## Author

**Sohail Ansari**

Full-Stack Developer | Backend Development | AI Applications

GitHub: https://github.com/sohail06015

---

If you find this project interesting, consider giving the repository a star.
