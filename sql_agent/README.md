# QueryMind — Autonomous SQL AI Agent

> **Plans, executes, validates, and self-corrects SQL queries using multi-step agentic reasoning.**

QueryMind is an enterprise-grade autonomous SQL agent that helps users understand their data through natural language conversations. Using advanced ReAct (Reasoning + Acting) patterns, it breaks down complex data questions into logical steps, executes optimized SQL queries, validates results, and self-corrects on failures—all with full transparency into the reasoning process.

## 🎯 What is QueryMind?

QueryMind transforms how teams interact with databases. Instead of writing SQL manually, users ask conversational questions about their data. The AI agent:

1. **Understands** intent from natural language queries
2. **Plans** decomposition into logical steps
3. **Acts** by executing SELECT queries autonomously
4. **Validates** correctness, safety, and cost
5. **Reflects** by self-correcting on failures

Perfect for:
- 📊 Data analysts exploring datasets
- 🎯 Business teams getting quick insights
- 🔒 Enterprises needing audit trails and safety guardrails
- 🚀 Teams tired of manual SQL writing

---

## ✨ Key Features

### 🧠 Autonomous Agent Core
- **ReAct Pattern Implementation** - Tool-aware reasoning with dynamic schema discovery
- **Multi-Step Reasoning** - Breaks complex questions into sub-questions
- **Context-Informed Decisions** - Learns database structure and makes intelligent choices

### 🔧 Self-Correcting SQL Engine
- **Automatic Error Detection** - Identifies syntax and logic errors
- **Intelligent Retry Loops** - Corrects issues without user intervention
- **Transparent Execution** - Shows exactly what SQL was generated and why

### 🗄️ Multi-Database Support
- PostgreSQL
- MySQL
- SQLite
- Turso/LibSQL (recommended for serverless)
- Unified connection management and dialect adaptation

### 🛡️ Enterprise Safety Guardrails
- **Query Validation** - Column names, types, and constraints verified pre-execution
- **Destructive Query Blocking** - DELETE, DROP, TRUNCATE, UPDATE automatically rejected
- **Cost & Complexity Estimation** - Warnings for expensive queries
- **Sandboxed Execution** - Isolated sessions with automatic rollback
- **Complete Audit Trail** - Full logging of all agent decisions

### 📈 Rich Insights & Visualizations
- **AI-Powered Insights** - Automatic analysis of query results
- **Smart Chart Recommendations** - Suggests best visualizations (bar, line, pie, area)
- **Follow-Up Questions** - Proactively suggests next questions to explore
- **Conversational Summaries** - Results explained in plain English

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/pnpm
- OpenAI API Key (for GPT-4o)
- A database (PostgreSQL, MySQL, SQLite, or Turso)

### Installation

```bash
# Clone the repository
git clone https://github.com/tejas-rastogi/querymind.git
cd querymind

# Install dependencies
pnpm install
```

### Configuration

Create a `.env.local` file in the project root:

```env
# Required: OpenAI API
OPENAI_API_KEY=sk-your-api-key-here

# Database (choose one)
# For Turso (recommended):
TURSO_DATABASE_URL=libsql://your-db.turso.io
TURSO_AUTH_TOKEN=your-token

# Or for PostgreSQL:
DATABASE_URL=postgresql://user:password@localhost:5432/querymind

# Or for MySQL:
DATABASE_URL=mysql://user:password@localhost:3306/querymind

# Or for SQLite (local development):
DATABASE_URL=file:./local.db
```

### Running

```bash
# Development server
pnpm dev
# Open http://localhost:3000

# Database migrations (if needed)
pnpm db:generate
pnpm db:migrate

# Production build
pnpm build
pnpm start
```

---

## 🏗️ Architecture

### Core Components

| Component | Purpose |
|-----------|---------|
| **Agent Core** (`src/app/api/chat/route.ts`) | ReAct reasoning loop with tool orchestration |
| **Database Schema** (`src/db/schema.ts`) | Drizzle ORM schema for query history logging |
| **SQL Validator** (`src/lib/sqlValidator.ts`) | Query validation, sanitization, and error correction |
| **Chart Recommender** (`src/lib/chartRecommender.ts`) | Intelligent chart type selection heuristics |
| **Insight Generator** (`src/lib/insightGenerator.ts`) | AI-powered analysis of query results |
| **UI Components** (`src/components/`) | React components for chat, setup, history |

### Agent Workflow

```
User Question
    ↓
Schema Tool (discover table structure)
    ↓
SQL Generation (gpt-4o)
    ↓
Explain SQL Tool (document reasoning)
    ↓
DB Execution (validate + execute)
    ↓
Generate Insights Tool (analyze results)
    ↓
Recommend Chart Tool (suggest visualization)
    ↓
Conversational Summary (present findings)
```

---

## 🎨 Tech Stack

- **Frontend:** React 19, Next.js 16 (App Router), TypeScript, Tailwind CSS v4
- **Backend:** Next.js API Routes, Vercel AI SDK, OpenAI GPT-4o
- **Database:** Drizzle ORM, Turso/LibSQL (or PostgreSQL/MySQL)
- **Icons:** Lucide React
- **UI/UX:** Dark mode only, premium AI systems aesthetic

---

## 📊 Use Cases

### 1. **Data Exploration**
- "What's the average product price by category?"
- "Show me sales trends for the last quarter"
- "Which regions have the highest revenue?"

### 2. **Business Intelligence**
- "Identify our top 10 customers by total purchase value"
- "Compare Q1 vs Q2 revenue growth"
- "Find products with low stock levels"

### 3. **Quality Assurance**
- "How many incomplete orders do we have?"
- "Show me duplicate entries in the customer table"
- "List all transactions with unusual patterns"

### 4. **Reporting**
- "Generate a monthly sales summary by region"
- "Create a dashboard showing KPI trends"
- "Export insights for stakeholder meetings"

---

## 🔐 Safety & Compliance

QueryMind implements enterprise-grade safeguards:

✅ **Read-Only Execution** - Only SELECT queries allowed
✅ **Query Validation** - All queries checked against schema before execution
✅ **Destructive Blocking** - DELETE, DROP, TRUNCATE, UPDATE automatically rejected
✅ **Cost Estimation** - Expensive queries flagged with warnings
✅ **Audit Logging** - Complete history of all queries and agent decisions
✅ **Sandboxed Sessions** - Each query runs in isolated transaction with rollback capability

---

## 📝 API Endpoints

### Chat
- `POST /api/chat` - Send messages to the agent, receive streaming responses

### Connection
- `POST /api/save-connection` - Save database credentials
- `POST /api/test-connection` - Test database connectivity

### Data
- `GET /api/history` - Retrieve query execution history
- `GET /api/analytics` - Get usage statistics and trends

### Admin
- `GET /api/seed` - Seed database with sample data (development only)

---

## 🛠️ Development

### Project Structure

```
sql_agent/
├── src/
│   ├── app/
│   │   ├── api/                 # API routes (chat, connection, history)
│   │   ├── chat/                # Chat interface page
│   │   ├── setup/               # Database connection wizard
│   │   ├── page.tsx             # Landing page
│   │   └── layout.tsx           # Root layout
│   ├── components/              # React components
│   ├── db/
│   │   ├── schema.ts            # Drizzle schema
│   │   ├── db.ts                # Database client
│   │   └── migrations/          # SQL migrations
│   └── lib/
│       ├── sqlValidator.ts      # Query validation logic
│       ├── chartRecommender.ts  # Chart type selection
│       └── insightGenerator.ts  # Result analysis
├── public/                       # Static assets
├── next.config.ts               # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS config
└── tsconfig.json                # TypeScript config
```

### Common Commands

```bash
# Development
pnpm dev                    # Start dev server
pnpm lint                   # Run ESLint

# Database
pnpm db:generate            # Generate migrations
pnpm db:migrate             # Apply migrations
pnpm db:studio              # Open Drizzle Studio

# Build & Deployment
pnpm build                  # Production build
pnpm start                  # Start production server
vercel                      # Deploy to Vercel (preview)
vercel --prod               # Deploy to Vercel (production)
```

---

## 🚀 Deployment

### Vercel (Recommended)

One-click deployment:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Ftejas-rastogi%2Fquerymind&env=OPENAI_API_KEY)

### Manual Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

### Environment Variables (Production)
Set these in your Vercel project settings:
- `OPENAI_API_KEY` - Your OpenAI API key
- `TURSO_DATABASE_URL` - Turso database URL
- `TURSO_AUTH_TOKEN` - Turso authentication token

---

## 📖 Documentation

- [Setup Guide](./DEPLOYMENT.md) - Detailed deployment instructions
- [Quick Start Guide](./QUICK_START.md) - Developer reference

---

## 🎓 How It Works: The Agent Lifecycle

### Step 1: Understand
User asks a natural language question about their data.

### Step 2: Plan
Agent analyzes the question and plans a multi-step approach.

### Step 3: Act
Agent discovers schema, generates SQL, executes queries.

### Step 4: Validate
Results validated for correctness, cost, and safety.

### Step 5: Reflect
If errors detected, agent self-corrects and retries.

---

## 🤝 Contributing

This is a premium, enterprise project. We welcome feedback and suggestions!

---

## 📄 License

Proprietary. See LICENSE file for details.

---

## 👨‍💻 Author

**Tejas Rastogi**

---

## 📞 Support

For issues, questions, or feature requests, please open an issue on GitHub.

---

**QueryMind** — Bringing autonomous intelligence to your databases. 🚀
