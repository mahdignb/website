import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isPublicWriting } from '../src/lib/writing.ts';

test('writing is hidden until its publication date', () => {
  const note = (published) => ({ id: 'note', data: { published } });
  assert.equal(isPublicWriting(note()), false);
  assert.equal(isPublicWriting(note(new Date('2999-01-01'))), false);
  assert.equal(isPublicWriting(note(new Date('2020-01-01'))), true);
});

test('the interactive lab stays available without a publication date', () => {
  assert.equal(isPublicWriting({ id: 'performance-engineering-lab', data: {} }), true);
});
