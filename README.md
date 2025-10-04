# AI-Powered SaaS Dashboard

A modern, full-featured SaaS dashboard with AI capabilities built with Next.js 14, Supabase, and the Vercel AI SDK. This application provides project management, analytics, and intelligent AI assistance for teams.

![Dashboard Preview](https://placeholder.svg?height=400&width=800&query=modern+dark+saas+dashboard)

## Features

### Core Features
- **Authentication & User Management** - Secure email/password authentication with Supabase Auth
- **Multi-tenant Architecture** - Organization-based access with role-based permissions
- **Project & Task Management** - Full CRUD operations with kanban board views
- **Real-time Updates** - Live data synchronization across users
- **Team Collaboration** - Invite members and manage team roles

### Analytics & Insights
- **Interactive Dashboards** - Visualize project metrics with Recharts
- **Task Completion Trends** - Track productivity over time
- **Project Status Distribution** - Monitor project health
- **Team Performance Metrics** - Analyze team velocity and workload

### AI-Powered Features
- **AI Knowledge Assistant** - Chat interface with RAG (Retrieval Augmented Generation)
- **Smart Project Summaries** - Auto-generated project overviews with recommendations
- **Workspace Insights** - AI-driven analysis of workload and productivity patterns
- **Contextual Recommendations** - Intelligent suggestions based on your data

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first styling
- **shadcn/ui** - High-quality React components
- **Recharts** - Data visualization library

### Backend & Database
- **Supabase** - PostgreSQL database with real-time capabilities
- **Supabase Auth** - Authentication and user management
- **Row Level Security (RLS)** - Database-level security policies

### AI Integration
- **Vercel AI SDK** - Streaming AI responses
- **OpenAI GPT-4o-mini** - Language model for chat and insights
- **RAG Implementation** - Context-aware AI responses using project data

## Project Structure

\`\`\`
/saas-ai-dashboard
├── /app                          # Next.js App Router
│   ├── /api                      # API routes
│   │   ├── /chat                 # AI chat endpoint
│   │   ├── /generate-summary     # Project summary generation
│   │   └── /generate-insights    # Workspace insights generation
│   ├── /dashboard                # Protected dashboard routes
│   │   ├── /projects             # Project management
│   │   ├── /analytics            # Analytics dashboard
│   │   ├── /ai-assistant         # AI chat interface
│   │   ├── /ai-insights          # AI insights page
│   │   └── /team                 # Team management
│   ├── /login                    # Login page
│   ├── /signup                   # Signup page
│   └── layout.tsx                # Root layout
├── /components                   # React components
│   ├── /dashboard                # Dashboard-specific components
│   ├── /projects                 # Project & task components
│   ├── /analytics                # Chart components
│   └── /ai                       # AI-related components
├── /lib                          # Utilities and helpers
│   ├── /actions                  # Server actions
│   ├── /supabase                 # Supabase client utilities
│   └── utils.ts                  # Utility functions
├── /scripts                      # Database scripts
│   ├── 01-create-tables.sql      # Table creation
│   ├── 02-enable-rls.sql         # Row Level Security
│   └── 03-seed-data.sql          # Sample data
└── middleware.ts                 # Auth middleware
\`\`\`

## Getting Started

### Prerequisites
- Node.js 18+ installed
- A Supabase account (free tier works)
- OpenAI API key (for AI features)

### Installation

1. **Clone or download the project**
   \`\`\`bash
   # If using the shadcn CLI (recommended)
   npx shadcn@latest init
   
   # Or download the ZIP from v0
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up Supabase Integration**
   
   In v0, click the gear icon (⚙️) in the top right and add the Supabase integration. This will automatically provide:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

4. **Run Database Scripts**
   
   In v0, you can run the SQL scripts directly:
   - `scripts/01-create-tables.sql` - Creates all database tables
   - `scripts/02-enable-rls.sql` - Enables Row Level Security
   - `scripts/03-seed-data.sql` - Adds sample data (optional)

5. **Add Environment Variables**
   
   Add these environment variables in Project Settings:
   \`\`\`env
   # Supabase (auto-added by integration)
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   
   # Site URL for auth redirects
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   
   # For development redirects (optional)
   NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000
   \`\`\`

6. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

7. **Open the app**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## Database Schema

The application uses the following main tables:

- **users** - User profiles and metadata
- **organizations** - Multi-tenant organizations
- **organization_members** - User-organization relationships with roles
- **projects** - Project information
- **tasks** - Task details with status and priority
- **activity_logs** - Audit trail of user actions

All tables are protected with Row Level Security (RLS) policies to ensure data isolation between organizations.

## Usage

### Authentication

1. **Sign Up** - Create a new account at `/signup`
2. **Login** - Access your account at `/login`
3. **Email Verification** - Check your email for verification link

### Project Management

1. **Create Projects** - Click "New Project" on the projects page
2. **Add Tasks** - Within a project, click "Add Task"
3. **Update Status** - Drag tasks between columns or use the status dropdown
4. **Mark Complete** - Check the checkbox on task cards

### AI Assistant

1. **Ask Questions** - Use natural language to query your projects
   - "What projects are overdue?"
   - "Show me high priority tasks"
   - "Summarize my current workload"

2. **Get Insights** - Visit the AI Insights page for:
   - Workspace-wide analysis
   - Productivity recommendations
   - Workload distribution insights

3. **Project Summaries** - Generate AI summaries for individual projects with actionable recommendations

### Analytics

View comprehensive metrics including:
- Task completion trends over time
- Project status distribution
- Task priority breakdown
- Team performance metrics

## AI Features Configuration

The AI features use the Vercel AI SDK with OpenAI models. By default, it uses `gpt-4o-mini` which is cost-effective and fast.

To use AI features, ensure you have:
1. Added the Supabase integration (for data retrieval)
2. The AI SDK is pre-configured to use Vercel's AI Gateway

No additional API keys are needed - the AI Gateway handles authentication automatically.

## Deployment

### Deploy to Vercel

1. Click the "Publish" button in v0
2. Or push to GitHub and import in Vercel
3. Add environment variables in Vercel project settings
4. Deploy!

### Post-Deployment

1. Update `NEXT_PUBLIC_SITE_URL` to your production URL
2. Configure Supabase redirect URLs in the Supabase dashboard
3. Run database scripts if not already done

## Security

- **Row Level Security (RLS)** - All database tables have RLS policies
- **Server-side Auth** - Authentication checked on the server
- **Protected Routes** - Middleware guards dashboard routes
- **Secure API Routes** - All API endpoints verify authentication

## Customization

### Styling

The app uses a dark theme with indigo accents. To customize:

1. Edit `app/globals.css` to change design tokens:
   \`\`\`css
   --background: 0 0% 0%;
   --foreground: 0 0% 100%;
   --primary: 239 84% 67%;
   \`\`\`

2. Modify component styles using Tailwind classes

### AI Models

To use different AI models, update the API routes:

\`\`\`typescript
// app/api/chat/route.ts
const result = await streamText({
  model: 'openai/gpt-4o', // Change model here
  // ...
})
\`\`\`

## Troubleshooting

### Supabase Connection Issues

- Verify environment variables are set correctly
- Check Supabase project is active
- Ensure RLS policies are enabled

### AI Features Not Working

- Confirm Supabase integration is connected
- Check that database has data to query
- Verify AI SDK is using correct model

### Authentication Redirects

- Set `NEXT_PUBLIC_SITE_URL` to your current URL
- Configure redirect URLs in Supabase dashboard under Authentication > URL Configuration

## Contributing

This is a v0 generated project. Feel free to:
- Customize for your needs
- Add new features
- Improve existing functionality
- Share your improvements

## License

MIT License - feel free to use this project for personal or commercial purposes.
