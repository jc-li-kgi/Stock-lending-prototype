// 產品頁首｜股票借貸專區、流程頁共用（返回 / 產品名稱 / 關閉）
// 往上滑時固定在頂端；下面的頁面大標題跟著內容捲走，頁籤或步驟條捲到頁首下方時固定（用 useStuck 判斷是否加陰影）
import { html, useState, useEffect, useRef } from '../../lib/preact.js';
import { Icon } from '../ui/Icon.js';
import { COPY } from '../../content/copy.js';

/**
 * <ProductHeader onBack=${…} onClose=${…} />
 *   title    頁首文字（預設 COPY.common.productName「股票借貸專區」，Body-R）
 *   onClose  不傳就不顯示關閉
 * 必須是 .page 的直接子層（sticky）
 */
export function ProductHeader({ title = COPY.common.productName, onBack, onClose }) {
  return html`
    <header class="product-header">
      ${onBack
        ? html`<button class="icon-btn page-header__slot" onClick=${onBack} aria-label="返回">
            <${Icon} name="chevron-back.svg" />
          </button>`
        : html`<span class="page-header__slot" />`}
      <p class="product-header__title t-body-regular c-primary">${title}</p>
      ${onClose
        ? html`<button class="icon-btn page-header__slot" onClick=${onClose} aria-label="關閉">
            <${Icon} name="close.svg" />
          </button>`
        : html`<span class="page-header__slot" />`}
    </header>
  `;
}

/**
 * 黏在頁首下方的元素（頁籤、步驟條）是否已固定住：固定住時才顯示陰影
 *   const [ref, stuck] = useStuck();
 *   <div ref=${ref} class=${stuck ? '… is-stuck' : '…'}>
 */
export function useStuck() {
  const ref = useRef();
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const update = () => {
      const el = ref.current;
      if (el) setStuck(el.getBoundingClientRect().top <= parseFloat(getComputedStyle(el).top) + 0.5);
    };
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
    return () => {
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, []);
  return [ref, stuck];
}
