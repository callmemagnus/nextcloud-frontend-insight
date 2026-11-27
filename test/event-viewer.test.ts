import { describe, it, expect } from 'vitest';
import { removeBase } from '../src/event-browser/utils';

// jsdom's default location is http://localhost:3000/, which utils.ts uses as the base.
describe('removeBase', () => {
  it('strips the instance base from absolute URLs', () => {
    expect(removeBase('http://localhost:3000/apps/files/')).toBe('apps/files/');
  });

  it('leaves URLs from other origins untouched', () => {
    expect(removeBase('https://example.com/apps/files/')).toBe('https://example.com/apps/files/');
  });
});
