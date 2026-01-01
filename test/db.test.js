import { test } from 'node:test';
import assert from 'node:assert';
test('needs a database', { skip: !process.env.DATABASE_URL && 'needs secrets' }, () => {
  assert.ok(process.env.DATABASE_URL);
});
