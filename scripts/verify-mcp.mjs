import assert from 'node:assert/strict';
import { withCampusFixtures } from '../server/campus-adapter.mjs';

await withCampusFixtures(async adapter => {
  const tools = (await adapter.listTools()).sort();
  assert.deepEqual(tools, ['campus_fixture_catalog', 'campus_fixture_status']);
  const status = await adapter.status();
  assert.equal(status.mode, 'local-fixture');
  assert.equal(status.transactions, false);
  const domains = ['food', 'instamart', 'dineout', 'scenes'];
  const catalogs = await Promise.all(domains.map(domain => adapter.catalog(domain)));
  assert.deepEqual(catalogs.map(catalog => catalog.domain), domains);
  await assert.rejects(adapter.catalog('unknown'));
  console.log(JSON.stringify({ tools, status, fixtureDomainsExercised: domains, invalidDomainRejected: true }, null, 2));
});
