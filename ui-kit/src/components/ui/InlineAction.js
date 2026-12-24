// 說明文字＋文字按鈕（同一行，置中，可換行）｜Figma：Text button/Inline with description
import { html } from '../../lib/preact.js';
import { Button } from './Button.js';
import { Icon } from './Icon.js';

/**
 * <InlineAction desc="匯入擔保品與借款一次搞定" label="馬上借一筆" chevron onClick=${go} />
 *   chevron  文字按鈕後面加 ›（前往）
 *   align    'center'（預設）| 'left'（放在卡片內容下方，例如試算結果的「立即匯撥」）
 */
export function InlineAction({ desc, label, onClick, chevron = false, align = 'center' }) {
  return html`
    <div class=${'inline-action' + (align === 'left' ? ' inline-action--left' : '')}>
      <span class="t-body-regular c-secondary">${desc}</span>
      <${Button} variant="text" onClick=${onClick}>
        ${label}${chevron && html`<${Icon} name="forward-16.svg" level="body" />`}
      <//>
    </div>
  `;
}
