require('dotenv').config();
const { N8nMcpServer } = require('n8n-mcp');
const { SkillsManager } = require('@n8n-as-code/skills');

async function main() {
  // Initialize MCP server for Claude integration
  const mcpServer = new N8nMcpServer({
    n8nUrl: process.env.N8N_WEBHOOK_URL || 'http://localhost:5678',
    apiKey: process.env.N8N_ENCRYPTION_KEY,
  });

  // Initialize skills manager
  const skillsManager = new SkillsManager({
    n8nUrl: process.env.N8N_WEBHOOK_URL || 'http://localhost:5678',
    credentials: {
      basicAuth: {
        user: process.env.N8N_BASIC_AUTH_USER,
        password: process.env.N8N_BASIC_AUTH_PASSWORD,
      },
    },
  });

  // Start MCP server
  await mcpServer.start();
  console.log('n8n MCP server started on port 3000');

  // Load dental receptionist skills
  await skillsManager.loadSkill('dental-receptionist', {
    workflows: {
      'ai-receptionist': './workflows/ai-receptionist.json',
      'booking': './workflows/booking.json',
      'escalation': './workflows/escalation.json',
    },
    prompts: {
      'receptionist-system': './prompts/receptionist-system.txt',
    },
  });

  console.log('Dental receptionist skills loaded');
}

main().catch(console.error);