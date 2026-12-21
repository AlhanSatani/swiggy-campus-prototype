import type { McpReceipt } from '../types/campus';

const OFFLINE_FALLBACK_ENTRIES: Record<string, { id: string; label: string }[]> = {
  food: [{ id: 'fixture-food-001', label: 'Synthetic food delivery entry' }],
  instamart: [{ id: 'fixture-instamart-001', label: 'Synthetic grocery delivery entry' }],
  dineout: [{ id: 'fixture-dineout-001', label: 'Synthetic dining discovery entry' }],
  scenes: [{ id: 'fixture-scenes-001', label: 'Synthetic events discovery entry' }],
};

export async function fetchMcpStatus(): Promise<McpReceipt> {
  const now = new Date().toISOString();
  try {
    const res = await fetch('/api/campus-fixtures/status', { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const domains = Array.isArray(data.status?.capabilities)
      ? data.status.capabilities.map((c: { domain: string }) => c.domain).join(', ')
      : 'food, instamart, dineout, scenes';
    return {
      source: 'local-mcp-stdio',
      mode: data.status?.mode ?? 'local-fixture',
      transactions: Boolean(data.status?.transactions),
      tool: data.tool ?? 'campus_fixture_status',
      summary: `Domains: ${domains} · Tools: ${(data.tools ?? []).join(', ')}`,
      timestamp: data.timestamp ?? now,
    };
  } catch {
    return {
      source: 'deterministic-offline-fallback',
      mode: 'local-fixture (offline fallback)',
      transactions: false,
      tool: 'campus_fixture_status (cached)',
      summary: 'Domains: food, instamart, dineout, scenes · Static build fallback',
      timestamp: now,
    };
  }
}

export async function fetchMcpCatalog(domain: 'food' | 'instamart' | 'dineout' | 'scenes'): Promise<McpReceipt> {
  const now = new Date().toISOString();
  try {
    const res = await fetch(`/api/campus-fixtures/catalog?domain=${encodeURIComponent(domain)}`, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const first = data.catalog?.entries?.[0];
    return {
      source: 'local-mcp-stdio',
      mode: data.catalog?.mode ?? 'local-fixture',
      transactions: false,
      tool: data.tool ?? 'campus_fixture_catalog',
      domain,
      summary: first ? `${first.id}: ${first.label}` : `Loaded ${domain} fixture`,
      timestamp: data.timestamp ?? now,
    };
  } catch {
    const first = OFFLINE_FALLBACK_ENTRIES[domain]?.[0];
    return {
      source: 'deterministic-offline-fallback',
      mode: 'local-fixture (offline fallback)',
      transactions: false,
      tool: 'campus_fixture_catalog (cached)',
      domain,
      summary: first ? `${first.id}: ${first.label}` : `Offline ${domain} fixture`,
      timestamp: now,
    };
  }
}
