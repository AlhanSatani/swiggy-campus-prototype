import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { withCampusFixtures } from './server/campus-adapter.mjs';

const ALLOWED_DOMAINS = new Set(['food', 'instamart', 'dineout', 'scenes']);

function campusFixturesMiddleware() {
  return {
    name: 'campus-fixtures-middleware',
    configureServer(server: {
      middlewares: {
        use: (
          path: string,
          handler: (
            req: { url?: string; method?: string },
            res: {
              statusCode: number;
              setHeader: (name: string, value: string) => void;
              end: (body: string) => void;
            },
          ) => void,
        ) => void;
      };
    }) {
      server.middlewares.use('/api/campus-fixtures', async (req, res) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        if (req.method !== 'GET') {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Read-only fixture endpoint' }));
          return;
        }
        try {
          const parsed = new URL(req.url || '/', 'http://127.0.0.1');
          const pathname = parsed.pathname;
          const timestamp = new Date().toISOString();

          if (pathname === '/status' || pathname === '/') {
            const payload = await withCampusFixtures(async (client: { status: () => Promise<unknown>; listTools: () => Promise<string[]> }) => ({
              status: await client.status(),
              tools: await client.listTools(),
            }));
            res.statusCode = 200;
            res.end(
              JSON.stringify({
                source: 'local-mcp-stdio',
                tool: 'campus_fixture_status',
                timestamp,
                ...payload,
              }),
            );
            return;
          }

          if (pathname === '/catalog') {
            const domain = parsed.searchParams.get('domain') || 'food';
            if (!ALLOWED_DOMAINS.has(domain)) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: 'Unsupported fixture domain' }));
              return;
            }
            const catalog = await withCampusFixtures((client: { catalog: (d: string) => Promise<unknown> }) =>
              client.catalog(domain),
            );
            res.statusCode = 200;
            res.end(
              JSON.stringify({
                source: 'local-mcp-stdio',
                tool: 'campus_fixture_catalog',
                args: { domain },
                timestamp,
                catalog,
              }),
            );
            return;
          }

          res.statusCode = 404;
          res.end(JSON.stringify({ error: 'Unknown fixture route' }));
        } catch (err) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: err instanceof Error ? err.message : 'Fixture error' }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), campusFixturesMiddleware()],
  test: { include: ['tests/**/*.test.mjs', 'tests/**/*.test.ts'] },
});
