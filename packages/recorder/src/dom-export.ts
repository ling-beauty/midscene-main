import { getElementXpath } from '@midscene/shared/extractor';
import type {
  ChromeRecordedEvent,
  RecordedDomExport,
  RecordedEvent,
} from './recorder';
import { convertToChromeEvent } from './recorder';

/** outerHTML 过长时截断，避免 JSON 体积过大 */
const MAX_OUTER_HTML_LENGTH = 80_000;

function truncateOuterHTML(html: string): string {
  if (html.length <= MAX_OUTER_HTML_LENGTH) {
    return html;
  }
  return `${html.slice(0, MAX_OUTER_HTML_LENGTH)}...[truncated]`;
}

function resolveClassName(el: Element): string | undefined {
  // SVG 等节点上 className 可能不是 string
  if (typeof (el as HTMLElement).className === 'string') {
    return (el as HTMLElement).className;
  }
  return el.getAttribute('class') ?? undefined;
}

/** 常见可交互控件祖先，用于点击目标从文字/图标等子节点向上归并 */
const INTERACTIVE_ANCESTOR_SELECTOR = [
  'button',
  // 含无 href 的 a 按钮、整块可点击链区等
  'a',
  'input:not([type="hidden"])',
  'select',
  'textarea',
  'label',
  '[role="button"]',
  '[role="link"]',
  '[role="menuitem"]',
  '[role="tab"]',
  '[role="switch"]',
  '[role="checkbox"]',
  '[role="radio"]',
  'summary',
].join(', ');

function resolveInteractiveAncestor(el: Element): Element | null {
  try {
    const found = el.closest(INTERACTIVE_ANCESTOR_SELECTOR);
    return found;
  } catch {
    return null;
  }
}

/**
 * 将录制中的 DOM 相关信息序列化为可写入 JSON 的结构（HTMLElement 无法 JSON 化，
 * 使用 outerHTML + xpath + tag/id/class 等字段代替）。
 */
export function serializeRecordedEventDomExport(
  event: RecordedEvent,
): RecordedDomExport | undefined {
  const el = event.element;
  const hasElement = el instanceof Element;

  const targetTagName =
    event.targetTagName ?? (hasElement ? el.tagName : undefined) ?? undefined;
  const targetId =
    event.targetId ??
    (hasElement ? (el as HTMLElement).id || undefined : undefined);
  const targetClassName =
    event.targetClassName ?? (hasElement ? resolveClassName(el) : undefined);

  let elementOuterHTML: string | undefined;
  let elementXpath: string | undefined;
  if (hasElement) {
    try {
      elementOuterHTML = truncateOuterHTML(el.outerHTML);
    } catch {
      elementOuterHTML = undefined;
    }
    try {
      elementXpath = getElementXpath(el);
    } catch {
      elementXpath = undefined;
    }
  }

  let interactionTagName: string | undefined;
  let interactionId: string | undefined;
  let interactionClassName: string | undefined;
  let interactionOuterHTML: string | undefined;
  let interactionXpath: string | undefined;

  if (event.type === 'click' && hasElement) {
    const interactive = resolveInteractiveAncestor(el);
    if (interactive && interactive !== el) {
      interactionTagName = interactive.tagName;
      interactionId = (interactive as HTMLElement).id || undefined;
      interactionClassName = resolveClassName(interactive);
      try {
        interactionOuterHTML = truncateOuterHTML(interactive.outerHTML);
      } catch {
        interactionOuterHTML = undefined;
      }
      try {
        interactionXpath = getElementXpath(interactive);
      } catch {
        interactionXpath = undefined;
      }
    }
  }

  const out: RecordedDomExport = {
    targetTagName,
    targetId: targetId || undefined,
    targetClassName,
    isLabelClick: event.isLabelClick,
    labelInfo: event.labelInfo,
    isTrusted: event.isTrusted,
    detail: event.detail,
    inputType: event.inputType,
    elementOuterHTML,
    elementXpath,
    interactionTagName,
    interactionId,
    interactionClassName,
    interactionOuterHTML,
    interactionXpath,
  };

  const meaningful = Object.entries(out).some(([, v]) => {
    if (v === undefined || v === null) return false;
    if (typeof v === 'object') return Object.keys(v).length > 0;
    return true;
  });

  return meaningful ? out : undefined;
}

export function enrichChromeEventWithDomExport(
  event: RecordedEvent,
): ChromeRecordedEvent {
  const domExport = serializeRecordedEventDomExport(event);
  const base = convertToChromeEvent(event);
  if (!domExport) {
    return base;
  }
  return { ...base, domExport };
}

export function convertRecordedEventsToChromeWithDom(
  events: RecordedEvent[],
): ChromeRecordedEvent[] {
  return events.map((e) => enrichChromeEventWithDomExport(e));
}
