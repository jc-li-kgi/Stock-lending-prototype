// 股票借貸試算結果｜Figma 3573:177268（試算）：預估可借款金額、維持率評估、預期匯入擔保品（預設收合）
// 情境：資訊瀏覽
//   預期匯入擔保品：有持有的標的顯示「此庫存需匯撥至借貸戶帳號，立即匯撥」（已借款 → 匯入擔保品；未借款不能只匯入 → 未開放）
//                  自選股票的張數超過庫存或無庫存時，另外顯示淡黃提示可從其他券商匯撥或下單買進（自行補的畫面）
//   申請借款：未借款 → 首次借款（預先勾選有庫存的試算標的）；已借款 → 再借一筆。重新試算 → 回專區試算頁籤
import { html, useEffect, useState } from '../../lib/preact.js';
import {
  PageHeader, InfoLabel, AmountHero, DetailRow, CollapsibleCard, Button, BottomActions, NoticeBar, InlineAction, Dialog,
} from '../../components/index.js';
import { useStore, updateCollateralDraft, showToast } from '../../store.js';
import { navigate } from '../../router.js';
import { startFlow } from '../../flows/flows.js';
import { LOAN_RULES, simulate, stockOf } from '../../lib/calc.js';
import { num, twd } from '../../lib/format.js';
import { COPY } from '../../content/copy.js';
import { canSimulate, simItems } from './SimulateForm.js';

export function SimulateResult() {
  const t = COPY.simulate;
  const account = useStore((s) => s.account);
  const items = useStore((s) => simItems(s.simDraft));
  const [ratioInfo, setRatioInfo] = useState(false);
  const back = () => navigate('/lending-zone?tab=simulate', { replace: true });

  // 沒有試算資料（例如直接開網址）就回專區試算頁籤
  useEffect(() => {
    if (!canSimulate(items)) back();
  }, []);
  if (!canSimulate(items)) return null;

  const r = simulate(items);
  const held = (code) => account.holdings.find((h) => h.code === code)?.lots ?? 0;
  const hasHeld = items.some((i) => held(i.code) > 0);
  const hasShortage = items.some((i) => i.lots > held(i.code));

  const borrow = () => {
    if (account.opened) return startFlow('existingLoan');
    startFlow('newAccountLoan');
    const selected = {};
    items.forEach((i) => {
      if (held(i.code)) selected[i.code] = Math.min(i.lots, held(i.code));
    });
    updateCollateralDraft({ selected });
  };
  const transfer = () => (account.opened ? startFlow('collateralIn') : showToast(COPY.common.notAvailable));

  return html`
    <div class="page sim-result">
      <${PageHeader} title=${t.resultTitle} onBack=${back} showShare=${false} />

      <main class="sim-result__content">
        <section class="card card--shadow sim-card">
          <${InfoLabel} label=${t.loanable} labelClass="t-subtitle-bold" class="c-primary" info=${t.loanableSheet} />
          <${AmountHero} amount=${r.loan} currencyName=${t.currencyName} />
          <${DetailRow}
            label=${t.maxTerm}
            value=${html`<span class="sim-card__term">
              <span class="t-body-bold">${t.maxTermValue(LOAN_RULES.termMonths)}</span>
              <span class="t-caption-regular c-secondary">${t.maxTermNote(LOAN_RULES.maxExtensions)}</span>
            </span>`}
            valueClass=""
          />
          <${DetailRow} label=${t.rate} info=${t.rateSheet} value=${`${+(LOAN_RULES.rate * 100).toFixed(2)}%`} valueClass="n-body-bold" />
        </section>

        <section class="card card--shadow sim-card">
          <${InfoLabel} label=${t.ratioTitle} labelClass="t-subtitle-bold" class="c-primary" onInfo=${() => setRatioInfo(true)} />
          <${DetailRow} label=${t.initialRatio} value=${`${Math.floor(r.ratio)}%`} />
          <${DetailRow}
            label=${t.callDrop}
            value=${html`<span class="sim-card__drop c-descend">
              <span>${twd(r.callDropValue)}</span><span>( -${Math.round(r.callDrop * 100)}% )</span>
            </span>`}
          />
          <${DetailRow} label=${t.callRepay} value=${twd(r.repayOnCall)} />
        </section>

        <p class="sim-result__note t-body-regular c-secondary">${t.note}</p>

        <${CollapsibleCard} title=${t.itemsTitle} defaultOpen=${false} variant="overview">
          ${items.map(
            (i) => html`<${DetailRow} label=${`${stockOf(i.code).name} ${i.code}`} value=${`${num(i.lots)} ${t.lotUnit}`} valueClass="t-body-bold" />`
          )}
          ${hasHeld && html`<${InlineAction} align="left" desc=${t.transferDesc} label=${t.transfer} onClick=${transfer} />`}
          ${hasShortage && html`<${NoticeBar} align="left">${t.shortageNote}<//>`}
        <//>
      </main>

      <${BottomActions}>
        <${Button} onClick=${borrow}>${t.borrow}<//>
        <${Button} variant="text" onClick=${back}>${t.again}<//>
      <//>

      <${Dialog} open=${ratioInfo} title=${t.ratioTitle} onClose=${() => setRatioInfo(false)}>
        <ul class="sim-ratio-info t-body-regular c-secondary">
          ${t.ratioSheet(LOAN_RULES.callRatio).map((line) => html`<li>${line}</li>`)}
        </ul>
      <//>
    </div>
  `;
}
