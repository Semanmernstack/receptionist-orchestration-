# Quick Start Guide - n8n Dental Receptionist

## Prerequisites
- Node.js 18+
- Docker and Docker Compose
- Supabase account and project
- API keys for OpenAI, Google, Gmail

## Supabase Setup

1. **Create a Supabase project** at https://supabase.com
2. **Run the schema**:
   - Go to SQL Editor in your Supabase dashboard
   - Copy and paste the contents of `supabase-schema.sql`
   - Execute the SQL

3. **Get your keys**:
   - Go to Settings → API in your Supabase dashboard
   - Copy the Project URL and anon/service_role keys

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   # Edit .env with your API keys
   ```

3. **Start n8n:**
   ```bash
   npm run n8n:up
   ```

4. **Access n8n:**
   - Open http://localhost:5678
   - Login with credentials from .env

## Import Workflows

1. In n8n UI, go to Workflows → Import
2. Upload these files in order:
   - `workflows/booking.json`
   - `workflows/escalation.json`
   - `workflows/ai-receptionist.json`

## Configure Credentials

In n8n UI, add these credentials:

- **OpenAI API**: Add your OpenAI API key
- **Supabase**: Add your Supabase URL and anon key
- **Google Calendar OAuth**: Set up OAuth for calendar access
- **Gmail**: Add Gmail credentials for sending emails

## Test the System

1. **Webhook test:**
   ```bash
   curl -X POST http://localhost:5678/webhook/ai-receptionist \
     -H "Content-Type: application/json" \
     -d '{"speechText": "I want to book a cleaning appointment"}'
   ```

2. **Claude Code integration:**
   ```bash
   /plugin install n8n-mcp
   /plugin install @n8n-as-code/skills
   ```

## Webhook Endpoints

- **Main receptionist:** `http://localhost:5678/webhook/ai-receptionist`
- **VAPI voice calls:** Point to main webhook
- **Twilio WhatsApp:** Point to main webhook

## Troubleshooting

- Check Docker containers: `docker-compose ps`
- View n8n logs: `npm run n8n:logs`
- Restart: `npm run n8n:down && npm run n8n:up`