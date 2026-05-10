// Get placeholder text based on run type
export const getPlaceholderForType = (type: string): string => {
  if (type === 'aiQuery') {
    return '你想查询什么？';
  }
  if (type === 'aiAssert') {
    return '你想断言什么？';
  }
  if (type === 'aiTap') {
    return '要点击哪个元素？';
  }
  if (type === 'aiDoubleClick') {
    return '要双击哪个元素？';
  }
  if (type === 'aiHover') {
    return '要在哪个元素上悬停？';
  }
  if (type === 'aiInput') {
    return '格式：<内容> | <元素描述>\n示例：hello world | 搜索框';
  }
  if (type === 'aiRightClick') {
    return '要右键哪个元素？';
  }
  if (type === 'aiKeyboardPress') {
    return '格式：<按键> | <元素（可选）>\n示例：Enter | 文本框';
  }
  if (type === 'aiScroll') {
    return '格式：<方向> <距离> | <元素（可选）>\n示例：down 500 | 正文区域';
  }
  if (type === 'aiLocate') {
    return '要定位哪个元素？';
  }
  if (type === 'aiBoolean') {
    return '要检查什么（返回 true/false）？';
  }
  if (type === 'aiNumber') {
    return '要提取哪个数字？';
  }
  if (type === 'aiString') {
    return '要提取哪段文本？';
  }
  if (type === 'aiAsk') {
    return '你想问什么？';
  }
  if (type === 'aiWaitFor') {
    return '要等待什么条件成立？';
  }
  return '你想执行什么操作？';
};
