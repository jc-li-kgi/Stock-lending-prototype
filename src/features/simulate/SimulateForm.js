// 可借貸額度試算：輸入擔保品與張數｜Figma 3573:177268（試算）
// 放在股票借貸專區「試算」頁籤；「試算」按鈕由專區頁放在 BottomActions（canSimulate 判斷是否可按）
//   庫存試算：帳號選單（未開放）＋只能選有持有的可借貸庫存；從彈窗勾選後帶入全部庫存張數，張數最多 = 持有張數
//   自選股票：可選所有可借貸標的（含不在庫存的），張數自行輸入
//   兩個頁籤的擔保品各自保存（store.simDraft.holdings / custom）；沒有擔保品時顯示「尚未選擇股票」
import { html, useState } from '../../lib/preact.js';
import { PickerField, NumberField, Button, Icon, TextTabs, AccountPicker, InlineAction } from '../../components/index.js';
import { useStore, updateSimDraft, showToast } from '../../store.js';
import { stockOf } from '../../lib/calc.js';
import { num, price } from '../../lib/format.js';
import { COPY } from '../../content/copy.js';
import { StockPickerSheet } from './StockPickerSheet.js';

const MAX_LOTS = 9999;

/** 目前的試算方式：holdings（庫存試算）| custom（自選股票） */
export function simMode(draft) {
  return draft?.mode === 'custom' ? 'custom' : 'holdings';
}

/** 目前頁籤的擔保品 [{ code, lots }] */
export function simItems(draft) {
  return draft?.[simMode(draft)] || [];
}

/** 至少一檔、每檔都有填張數，才能試算 */
export function canSimulate(items) {
  return items.length > 0 && items.every((i) => i.code && i.lots > 0);
}

export function SimulateForm() {
  const t = COPY.simulate;
  const draft = useStore((s) => s.simDraft);
  const account = useStore((s) => s.account);
  const mode = simMode(draft);
  const items = simItems(draft);
  const fromHoldings = mode === 'holdings';
  const [picking, setPicking] = useState(null); // 'add' = 新增（多選）；數字 = 換掉第幾檔（單選）

  const held = (code) => account.holdings.find((h) => h.code === code)?.lots ?? 0;
  const save = (next) => updateSimDraft({ [mode]: next });
  const setItem = (i, patch) => save(items.map((it, k) => (k === i ? { ...it, ...patch } : it)));
  const remove = (i) => save(items.filter((_, k) => k !== i));
  // 新增的股票：庫存試算帶入全部持有張數，自選股票由使用者輸入
  const newItem = (code) => ({ code, lots: fromHoldings ? held(code) : null });

  // 彈窗勾選完成：保留原本已填的張數，新勾的加在後面，取消勾選的移除
  const confirmPicked = (codes) => {
    const kept = items.filter((it) => codes.includes(it.code));
    const added = codes.filter((c) => !items.some((it) => it.code === c)).map(newItem);
    save([...kept, ...added]);
    setPicking(null);
  };

  return html`
    <div class="sim-form">
      <div class="sim-form__head">
        <p class="sim-form__intro t-body-regular c-primary">${t.intro}</p>
        <${TextTabs} tabs=${t.modes} active=${mode} onChange=${(m) => updateSimDraft({ mode: m })} />
        ${fromHoldings &&
        html`<div class="sim-form__account"><${AccountPicker} account=${account} onClick=${() => showToast(COPY.common.notAvailable)} /></div>`}
      </div>

      ${items.length === 0
        ? html`
            <div class="sim-empty">
              <img src="assets/illustrations/empty-no-stock.svg" width="160" height="160" alt="" />
              <p class="t-headline c-primary">${t.emptyTitle}</p>
              <${InlineAction} desc=${fromHoldings ? t.emptyDescHoldings : t.emptyDescCustom} label=${t.emptyAction} chevron
                onClick=${() => setPicking('add')} />
            </div>
          `
        : html`
            <div class="sim-items">
              ${items.map((it, i) => {
                const stock = stockOf(it.code);
                const max = fromHoldings ? held(it.code) : MAX_LOTS;
                return html`
                  <section class="card card--full sim-item">
                    <div class="sim-item__head">
                      <p class="t-body-bold c-primary">${t.itemLabel(i + 1)}</p>
                      <${Button} variant="text" tone="negative" onClick=${() => remove(i)}>${t.remove}<//>
                    </div>
                    <${PickerField}
                      displayValue=${`${stock.name} ${it.code}`}
                      placeholder=${t.pickPlaceholder}
                      onOpen=${() => setPicking(i)}
                      hint=${t.holdingHint(price(stock.price), num(held(it.code)))}
                    />
                    <${NumberField}
                      label=${t.lotsLabel}
                      value=${it.lots}
                      onChange=${(lots) => setItem(i, { lots })}
                      placeholder=${t.lotsPlaceholder}
                      suffix=${t.lotUnit}
                      max=${max}
                    />
                  </section>
                `;
              })}
            </div>
            <div class="sim-form__add">
              <${Button} variant="text" onClick=${() => setPicking('add')}><${Icon} name="add.svg" level="body" tint />${t.addStock}<//>
            </div>
          `}

      <${StockPickerSheet}
        open=${picking != null}
        source=${mode === 'holdings' ? 'holdings' : 'all'}
        multiple=${picking === 'add'}
        selected=${items.map((it) => it.code)}
        exclude=${typeof picking === 'number' ? items.filter((_, k) => k !== picking).map((it) => it.code) : []}
        onConfirm=${confirmPicked}
        onSelect=${(code) => {
          setItem(picking, newItem(code));
          setPicking(null);
        }}
        onClose=${() => setPicking(null)}
      />
    </div>
  `;
}
