import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { campusCatalog, campusStatus } from './fixtures.mjs';

const server = new McpServer({ name: 'campus-local-fixtures', version: '0.0.0' });

server.registerTool('campus_fixture_status', {
  description: 'Report the local synthetic fixture mode and enabled domains.',
  inputSchema: {},
}, () => ({ content: [{ type: 'text', text: JSON.stringify(campusStatus()) }] }));

server.registerTool('campus_fixture_catalog', {
  description: 'Return one synthetic catalog sample for a supported domain.',
  inputSchema: { domain: z.enum(['food', 'instamart', 'dineout', 'scenes']) },
}, ({ domain }) => ({ content: [{ type: 'text', text: JSON.stringify(campusCatalog(domain)) }] }));

await server.connect(new StdioServerTransport());
