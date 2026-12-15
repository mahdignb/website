import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isPublicWriting } from '../src/lib/writing.ts';

test('writing is hidden until its publication date', () => {
  const note = (published) => ({ id: 'note', data: { published } });
  assert.equal(isPublicWriting(note()), false);
  assert.equal(isPublicWriting(note(new Date('2999-01-01'))), false);
  assert.equal(isPublicWriting(note(new Date('2020-01-01'))), true);
});

test('undated lab notes are drafts too', () => {
  assert.equal(isPublicWriting({ id: 'performance-engineering-lab', data: {} }), false);
});

test('a draft stays private even after its scheduled date', () => {
  assert.equal(isPublicWriting({ data: { published: new Date('2020-01-01'), draft: true } }), false);
});
