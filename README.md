# n8n Dental Receptionist

An AI-powered receptionist for dental clinics using n8n workflows, OpenAI, Supabase, and multiple communication channels.

## Features

- 🤖 **AI Receptionist**: OpenAI GPT-4 powered conversation handling
- 📅 **Appointment Booking**: Google Calendar + Supabase integration
- 🔄 **Reschedule/Cancel**: Full appointment management
- 📱 **Multi-Channel**: Web chat, voice calls (VAPI), WhatsApp (Twilio)
- 📧 **Human Escalation**: Gmail email notifications (dynamic recipient)
- 🗄️ **Database**: Supabase for patient and appointment data
- 🔧 **Claude Code Integration**: Natural language workflow control

## Quick Start

See [QUICKSTART.md](QUICKSTART.md) for detailed setup instructions.

## Architecture

```
Patient Request → Webhook → OpenAI GPT-4 → Parse Response → Action
                                      ↓
                               Book/Reschedule/Cancel
                                      ↓
                         Google Calendar + Supabase
                                      ↓
                               Confirmation/Email
```

## Workflows

- **AI Receptionist** (`workflows/ai-receptionist.json`): Main conversation handler
- **Booking** (`workflows/booking.json`): Google Calendar + Supabase operations
- **Escalation** (`workflows/escalation.json`): Email notifications

## Database Schema

See [supabase-schema.sql](supabase-schema.sql) for the database structure.

## Environment Variables

See `.env.example` for required configuration including OpenAI, Supabase, Google, Gmail, Twilio, and VAPI keys.

## API Endpoints

- Main webhook: `POST /webhook/ai-receptionist`
- MCP server: `http://localhost:3000`

## Development

```bash
# Install dependencies
npm install

# Start services
npm run n8n:up

# Run MCP server
npm start
```

## License

MIT