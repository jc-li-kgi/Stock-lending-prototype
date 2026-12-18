// 流程頁框架（產品頁首 + 頁面大標題 + 步驟條 + 內容 + 底部按鈕）｜流程申請的每一步都用這個
import { html } from '../../lib/preact.js';
import { ProductHeader, useStuck } from './ProductHeader.js';
import { StepBar } from './StepBar.js';
import { StickyFooter } from './StickyFooter.js';
import { BottomActions } from './BottomActions.js';

/**
 * <FlowPage title="申請借款" step=${flowPosition(PATH)} onBack=${…} onClose=${() => exitFlow()}
 *   actions=${html`<Button>下一步</Button>`}>
 *   …內容…
 * </FlowPage>
 *
 *   title          頁面大標題（Subtitle-B，置中，往上滑時跟著內容捲走）
 *   onBack         頁首返回（上一步；第 1 步回到進入流程前的頁面）
 *   onClose        頁首關閉 ✕（離開流程）；不傳就不顯示
 *   actions        內容下方的按鈕（BottomActions：距內容至少 32，內容不滿一屏時置底）
 *   actionsClass   按鈕區額外 class（例如限制按鈕寬度）
 *   sticky         固定在畫面底部的操作區（例如總計 + 下一步），和 actions 擇一
 * 往上滑時：頁首（返回＋股票借貸專區＋關閉）固定在頂端，大標題捲走，步驟條固定在頁首下方（固定住才有淺陰影）
 * 間距：標題→步驟條 24、步驟條→內容 24、內容區塊之間 24（Guideline：流程申請）
 */
export function FlowPage({ title, step, onBack, onClose, actions, actionsClass = '', sticky, children }) {
  const [stepRef, stuck] = useStuck();
  return html`
    <div class="page flow-page">
      <${ProductHeader} onBack=${onBack} onClose=${onClose} />
      <h1 class="flow-page__title t-subtitle-bold c-primary">${title}</h1>
      ${step && html`<div class=${'flow-page__step' + (stuck ? ' is-stuck' : '')} ref=${stepRef}><${StepBar} ...${step} /></div>`}

      <div class="flow-page__body">
        <div class="flow-page__content">${children}</div>
        ${actions && html`<${BottomActions} class=${actionsClass}>${actions}<//>`}
      </div>

      ${sticky && html`<${StickyFooter}>${sticky}<//>`}
    </div>
  `;
}
