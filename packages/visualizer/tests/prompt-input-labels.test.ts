import { describe, expect, test } from 'vitest';
import { getPromptInputActionLabel } from '../src/utils/action-label';

describe('getPromptInputActionLabel', () => {
  test('override label wins over the auto-derived type label', () => {
    expect(getPromptInputActionLabel('aiAct', '自定义')).toBe('自定义');
    expect(getPromptInputActionLabel('aiTap', 'Send')).toBe('Send');
  });

  test('derives the label from the selected type when no override is given', () => {
    expect(getPromptInputActionLabel('aiAct')).toBe('操作');
    expect(getPromptInputActionLabel('aiTap')).toBe('点击');
  });

  test('falls back to 操作 when neither an override nor a usable type exists', () => {
    expect(getPromptInputActionLabel('')).toBe('操作');
  });
});
