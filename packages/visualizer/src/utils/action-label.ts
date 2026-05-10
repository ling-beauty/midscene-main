/** 主界面类型按钮、下拉菜单等处的显示名称 */
const ACTION_TYPE_LABELS: Record<string, string> = {
  aiAct: '操作',
  aiTap: '点击',
  aiQuery: '查询',
  aiAssert: '断言',
  aiDoubleClick: '双击',
  aiHover: '悬停',
  aiInput: '输入',
  aiRightClick: '右键',
  aiKeyboardPress: '按键',
  aiScroll: '滚动',
  aiLocate: '定位',
  aiBoolean: '是非',
  aiNumber: '数字',
  aiString: '文本',
  aiAsk: '提问',
  aiWaitFor: '等待',
};

export const actionNameForType = (type: string) => {
  if (!type) return '';
  const mapped = ACTION_TYPE_LABELS[type];
  if (mapped) return mapped;

  const typeWithoutAi = type.startsWith('ai') ? type.slice(2) : type;

  if (typeWithoutAi.startsWith('IOS')) {
    return typeWithoutAi
      .substring(3)
      .replace(/([A-Z])/g, ' $1')
      .replace(/^/, 'IOS')
      .trim();
  }

  const fullName = typeWithoutAi.replace(/([A-Z])/g, ' $1').trim();
  const words = fullName.split(' ');
  const result = words.length > 3 ? words.slice(-3).join(' ') : fullName;

  return result.replace(/\b\w/g, (c) => c.toUpperCase());
};

/**
 * Resolves the label shown on the prompt input primary action button.
 *
 * Priority:
 *   1. `overrideLabel` — when provided, it wins unconditionally. This lets an
 *      embedding host pin a stable label regardless of the current type.
 *   2. `actionNameForType(type)` — the auto-derived label for the selected type.
 *   3. Literal `'操作'` — last-resort fallback when neither is available.
 */
export const getPromptInputActionLabel = (
  type: string,
  overrideLabel?: string,
) => {
  if (overrideLabel) return overrideLabel;
  return actionNameForType(type) || '操作';
};
