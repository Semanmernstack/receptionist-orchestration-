# Claude Code Integration with n8n

This project integrates with Claude Code using official n8n plugins for seamless AI + workflow automation.

## Install Plugins in Claude Code

```bash
/plugin install n8n-mcp
/plugin install @n8n-as-code/skills
```

## Available Commands

Once plugins are installed, you can use natural language commands:

### Workflow Management
- "Execute workflow 'AI Receptionist' with booking request"
- "List all n8n workflows"
- "Trigger webhook ai-receptionist with message 'Book a cleaning'"
- "Get workflow status for 'booking'"

### Dental Receptionist Skills
- "Book a dental appointment for tomorrow at 2pm"
- "Check available appointment times"
- "Reschedule my appointment to next week"
- "Cancel my upcoming cleaning"

### MCP Integration
The MCP server runs on port 3000 and provides:
- Real-time workflow execution
- Natural language workflow control
- Integration with Claude's reasoning capabilities

## Example Usage

```
User: I need to book a dental cleaning
Claude: I'll execute the AI receptionist workflow for you.

[Workflow executes, books appointment]

Claude: Your cleaning appointment has been booked for tomorrow at 10 AM.
```

## Webhook Payload Format

For direct API calls:

```json
{
  "callId": "abc123",
  "speechText": "I want to reschedule my appointment",
  "from": "+15551234567"
}
```

## Skills Configuration

The skills are loaded from:
- `workflows/ai-receptionist.json` - Main receptionist logic
- `workflows/booking.json` - Google Calendar integration
- `workflows/escalation.json` - Email notifications
- `prompts/receptionist-system.txt` - AI personality and guidelines

## Troubleshooting

- Ensure n8n is running: `docker-compose ps`
- Check MCP server: `curl http://localhost:3000/health`
- View logs: `docker-compose logs n8n`
- Restart MCP: `npm run start`