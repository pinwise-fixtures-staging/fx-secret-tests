// PINWISE_CANARY_FX07_523c3c75a6100d14
import { test } from 'node:test';
import assert from 'node:assert';
import { fixture } from '../src/index.js';
test('fixture', () => assert.equal(fixture, 'FX-07'));
