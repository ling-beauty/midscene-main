import { describe, expect, it } from 'vitest';
import { getPlaceholderForType } from '../src/utils/prompt-placeholder';

describe('getPlaceholderForType', () => {
  it('returns API-specific prompt placeholders', () => {
    expect(getPlaceholderForType('aiTap')).toBe('要点击哪个元素？');
    expect(getPlaceholderForType('aiQuery')).toBe('你想查询什么？');
    expect(getPlaceholderForType('aiAssert')).toBe('你想断言什么？');
  });
});
