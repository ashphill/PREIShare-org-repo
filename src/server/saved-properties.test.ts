// src/server/saved-properties.test.ts
// Unit tests for the saved-properties ownership rule, savedRowBelongsToUser(rowUserId, sessionUserId).
// Runs with the existing `npm test` script (node --test --experimental-strip-types).
// No database, no Supabase client, no secrets: the helper is a pure function.
// It is imported from the dependency-free file that src/server/saved-properties.ts re-exports,
// because plain Node cannot load the server module's extensionless framework imports.
import assert from 'node:assert/strict'
import test from 'node:test'
import { savedRowBelongsToUser } from './saved-properties-ownership.ts'

test('same investor owns the saved row', () => {
  assert.equal(savedRowBelongsToUser('user-a', 'user-a'), true)
})

test('a different investor does not own the saved row', () => {
  assert.equal(savedRowBelongsToUser('user-a', 'user-b'), false)
  assert.equal(savedRowBelongsToUser('user-b', 'user-a'), false)
})

test('a missing signed-in id does not own the row', () => {
  assert.equal(savedRowBelongsToUser('user-a', null), false)
  assert.equal(savedRowBelongsToUser('user-a', undefined), false)
  assert.equal(savedRowBelongsToUser('user-a', ''), false)
})

test('a missing row user id is not a match', () => {
  assert.equal(savedRowBelongsToUser(null, 'user-a'), false)
  assert.equal(savedRowBelongsToUser(undefined, 'user-a'), false)
  assert.equal(savedRowBelongsToUser('', 'user-a'), false)
})

test('two missing ids are never a match', () => {
  assert.equal(savedRowBelongsToUser(null, null), false)
  assert.equal(savedRowBelongsToUser('', ''), false)
})
