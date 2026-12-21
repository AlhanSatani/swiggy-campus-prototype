import { expect, test } from 'vitest';
import { campusCatalog, campusStatus } from '../server/fixtures.mjs';

test('the local fixture gives deterministic synthetic results for each domain', () => {
  const status = campusStatus();
  expect(status).toMatchObject({ mode: 'local-fixture', transactions: false });
  for (const { domain } of status.capabilities) {
    expect(campusCatalog(domain)).toEqual(campusCatalog(domain));
    expect(campusCatalog(domain).entries[0].id).toBe(`fixture-${domain}-001`);
  }
});

test('unsupported domains fail explicitly', () => {
  expect(() => campusCatalog('unknown')).toThrow('Unsupported fixture domain');
});
