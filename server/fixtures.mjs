export const fixtureCapabilities = Object.freeze([
  { domain: 'food', label: 'Food delivery' },
  { domain: 'instamart', label: 'Grocery delivery' },
  { domain: 'dineout', label: 'Dining discovery' },
  { domain: 'scenes', label: 'Events discovery' },
]);

export function campusStatus() {
  return { mode: 'local-fixture', transactions: false, capabilities: fixtureCapabilities };
}

export function campusCatalog(domain) {
  const capability = fixtureCapabilities.find(entry => entry.domain === domain);
  if (!capability) throw new Error('Unsupported fixture domain');
  return {
    mode: 'local-fixture',
    domain,
    entries: [{ id: `fixture-${domain}-001`, label: `Synthetic ${capability.label.toLowerCase()} entry` }],
  };
}
