// 選擇可擔保的股票（底部彈窗：搜尋 + 股票清單）｜Figma 3573:177268（試算）
//   source='holdings'  庫存試算：只列可借貸的庫存，顯示收盤價＋庫存張數；多選時有「全選」
//   source='all'       自選股票：所有可借貸的股票（含不在庫存、只供試算的標的），只顯示收盤價
//   multiple           勾選多檔後按「確認」（Figma 沒有確認按鈕，自行補）；不傳 = 點一下就選定（擔保品卡片的下拉選單）
import { html, useState, useEffect } from '../../lib/preact.js';
import { Sheet, SearchField, EmptyState, Checkbox, Button } from '../../components/index.js';
import { useStore } from '../../store.js';
import { STOCKS } from '../../mock/stocks.js';
import { num, price } from '../../lib/format.js';
import { COPY } from '../../content/copy.js';

/**
 * 多選：<StockPickerSheet open source="holdings" multiple selected=${['0050']} onConfirm=${(codes) => …} onClose=${close} />
 * 單選：<StockPickerSheet open source="all" exclude=${['0056']} onSelect=${(code) => …} onClose=${close} />
 */
export function StockPickerSheet({ open, source = 'all', multiple = false, selected = [], exclude = [], onSelect, onConfirm, onClose }) {
  const t = COPY.simulate;
  const holdings = useStore((s) => s.account.holdings);
  const [keyword, setKeyword] = useState('');
  const [picked, setPicked] = useState(selected);
  // 每次打開：清空搜尋、勾選狀態帶入目前的擔保品
  useEffect(() => {
    if (open) {
      setKeyword('');
      setPicked(selected);
    }
  }, [open]);

  const held = (code) => holdings.find((h) => h.code === code)?.lots ?? 0;
  const fromHoldings = source === 'holdings';
  const all = Object.entries(STOCKS)
    .filter(([code, s]) => s.type === 'eligible' && !exclude.includes(code))
    .filter(([code]) => !fromHoldings || held(code) > 0)
    .sort(([a], [b]) => held(b) - held(a)); // 有庫存的排前面
  const list = all.filter(([code, s]) => !keyword || s.name.includes(keyword) || code.includes(keyword));

  const toggle = (code, on) => setPicked((p) => (on ? [...p, code] : p.filter((c) => c !== code)));
  const allChecked = all.length > 0 && all.every(([code]) => picked.includes(code));

  const metrics = (code, s) => html`
    <span class="stock-picker__metrics">
      <span><span class="t-caption-regular c-secondary">${t.price}</span> <span class="n-body-regular c-primary">${price(s.price)}</span></span>
      ${fromHoldings &&
      html`<span><span class="t-caption-regular c-secondary">${t.holding}</span> <span class="t-caption-regular c-primary">${num(held(code))} ${t.lotUnit}</span></span>`}
    </span>
  `;
  const name = (code, s) => html`
    <span class="stock-picker__name">
      <span class="t-subtitle-regular c-primary">${s.name}</span>
      <span class="n-subtitle-regular c-primary">${code}</span>
    </span>
  `;

  return html`
    <${Sheet} open=${open} title=${t.sheetTitle} fullHeight onClose=${onClose}>
      <div class="sheet__content stock-picker__search">
        <${SearchField} value=${keyword} onChange=${setKeyword} placeholder=${t.searchPlaceholder} />
      </div>
      ${list.length === 0
        ? html`<${EmptyState} text=${all.length ? t.emptySearch : t.noHoldings} />`
        : multiple
        ? html`
            <div class="stock-picker stock-picker--multi">
              ${fromHoldings &&
              !keyword &&
              html`<label class="stock-picker__all">
                <${Checkbox} checked=${allChecked} label=${t.selectAll}
                  onChange=${(on) => setPicked(on ? all.map(([code]) => code) : [])} />
                <span class="t-subtitle-regular c-primary">${t.selectAll}</span>
              </label>`}
              ${list.map(
                ([code, s]) => html`
                  <div class="stock-picker__check">
                    <${Checkbox} checked=${picked.includes(code)} label=${s.name} onChange=${(on) => toggle(code, on)} />
                    <button type="button" class="stock-picker__text" onClick=${() => toggle(code, !picked.includes(code))}>
                      ${name(code, s)} ${metrics(code, s)}
                    </button>
                  </div>
                `
              )}
            </div>
          `
        : html`
            <div class="stock-picker">
              ${list.map(
                ([code, s]) => html`
                  <button class="stock-picker__item" onClick=${() => onSelect(code)}>${name(code, s)} ${metrics(code, s)}</button>
                `
              )}
            </div>
          `}
      ${multiple &&
      html`<div class="stock-picker__footer">
        <${Button} disabled=${picked.length === 0} onClick=${() => onConfirm(picked)}>${t.pickConfirm(picked.length)}<//>
      </div>`}
    <//>
  `;
}
