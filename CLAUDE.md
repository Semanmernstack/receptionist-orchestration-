# n8n Dental Receptionist

## Overview
This project builds a dental clinic AI receptionist for My Business Dental.

- Channels: web chat, voice calls via VAPI, WhatsApp via Twilio
- AI model: OpenAI (GPT-4)
- Booking: Google Calendar + Supabase integration
- Human escalation: Gmail email notifications (dynamic recipient)
- Appointment support: book, reschedule, cancel, availability checks

---

## Files created
- `docker-compose.yml` - n8n + postgres + redis
- `.env.example` - environment variables
- `package.json` - Node.js dependencies (n8n-mcp, n8n skills)
- `index.js` - Integration entry point
- `workflows/ai-receptionist.json` - main workflow
- `workflows/booking.json` - booking subworkflow
- `workflows/escalation.json` - email escalation
- `prompts/receptionist-system.txt` - Claude system prompt
- `QUICKSTART.md` - quick setup guide
- `CLAUDE_CODE_INTEGRATION.md` - Claude Code plugin documentation
- `README.md` - this file

---

## Setup

### Code Installation (Recommended - Official Packages)

1. **Install Node.js dependencies**:
   ```bash
   cd c:\Users\HP\reception
   npm install
   ```
   This installs:
   - `n8n-mcp` (v2.47.1) - MCP protocol for n8n
   - `@n8n-as-code/skills` (v1.7.0) - AI agent skills

2. **Copy environment file**:
   ```bash
   cp .env.example .env
   ```
   Fill in your credentials:
   - OPENAI_API_KEY: Your OpenAI API key
   - OPENAI_MODEL: gpt-4 (or gpt-3.5-turbo)
   - Google Calendar credentials
   - Gmail credentials
   - DEFAULT_ESCALATION_EMAIL: Default recipient for escalations
   - VAPI_API_KEY: Your VAPI key
   - N8N_ENCRYPTION_KEY: Random string for n8n encryption

3. **Start n8n**:
   ```bash
   npm run n8n:up
   # Or: docker-compose up -d
   ```

4. **Open n8n**:
   - Navigate to `http://localhost:5678`
   - Login with credentials from `.env`

5. **Install Claude Code Plugins**:
   In Claude Code terminal:
   ```bash
   /plugin install n8n-mcp
   /plugin install @n8n-as-code/skills
   ```

### For Detailed Setup: See [QUICKSTART.md](QUICKSTART.md)

## Import workflows
1. In n8n, go to `Workflows -> Import`.
2. Upload:
   - `workflows/booking.json`
   - `workflows/escalation.json`
   - `workflows/ai-receptionist.json`
3. Activate `AI Receptionist` workflow.

## Webhook URLs
Works directly with official npm packages:
- **n8n-mcp** - Model Context Protocol integration
- **@n8n-as-code/skills** - AI agent automation skills

### Install in Claude Code
```bash
/plugin install n8n-mcp
/plugin install @n8n-as-code/skills
```

### Use in Claude Code
```
Execute workflow "AI Receptionist" with booking request
List all n8n workflows
Trigger webhook ai-receptionist with message "Book a cleaning"
```
{
  "callId": "abc123",
  "speechText": "I want to reschedule my appointment",
  "from": "+15551234567",
  "escalationEmail": "custom@recipient.com"  // Optional: dynamic escalation recipient
}
```

## Claude Code Integration with n8n Plugins

Use Claude Code with official n8n plugins for seamless AI + workflow automation.

### Install Plugins in Claude Code
```bash
/plugin install czlonkowski/n8n-skills
/plugin install n8n/mcp
```

### Use in Claude Code
Ask Claude naturally:
- "Execute the dental receptionist workflow with a booking request"
- "List all my n8n workflows"
- "Trigger the ai-receptionist webhook with patient data"

**For detailed setup**: See [CLAUDE_CODE_INTEGRATION.md](CLAUDE_CODE_INTEGRATION.md)

---

## Next steps
- Point your VAPI inbound call webhook to `http://<host>/webhook/ai-receptionist`.
- Configure Twilio WhatsApp webhook to the same endpoint.
- Configure Google Calendar and Gmail credentials inside n8n.
- Test booking, rescheduling, and cancellation flows.
- For MCP: Install dependencies and run the MCP server to enable Claude control.
**For Claude Code integration**: Follow [CLAUDE_CODE_INTEGRATION.md](CLAUDE_CODE_INTEGRATION.md)