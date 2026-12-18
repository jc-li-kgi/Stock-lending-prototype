// 入口二：股票借貸專區｜Figma 3630:71549（借貸專區＿未借貸）
// 證券主頁 › 快捷功能「股票借貸」→ 股票借貸專區（返回、關閉都回到主頁）；或 帳務 › 授信管理 ›「前往專區」
//   頁首（返回＋股票借貸專區＋關閉）與總覽 / 試算頁籤往上滑時固定在頂端；頁面標題「活用長期持股…」跟著內容捲走
//   尚未借款（account.opened = false）→ 專區初始頁：方案卡（馬上借一筆）＋ 可擔保的庫存列表（匯入）
//   已借款                          → 專區總覽：摘要卡 + 快捷功能 + 尚可匯入擔保品
import { html, useState, useEffect } from '../lib/preact.js';
import {
  Icon, SegmentedTabs, SectionHeader, SearchField, InlineAction, Button, BottomActions, ProductHeader, useStuck,
} from '../components/index.js';
import { useStore, showToast, markIntroShown } from '../store.js';
import { navigate } from '../router.js';
import { startFlow } from '../flows/flows.js';
import { groupHoldings, importablePotential, stockOf } from '../lib/calc.js';

const stockName = (code) => stockOf(code).name;
import { twd, dateTime } from '../lib/format.js';
import { COPY } from '../content/copy.js';
import { LendingSummaryCard } from '../features/hub/LendingSummaryCard.js';
import { LoanIntroCard } from '../features/hub/LoanIntroCard.js';
import { QuickActions } from '../features/hub/QuickActions.js';
import { DueSoonNotice } from '../features/hub/DueSoonNotice.js';
import { RepayMethodSheet } from '../features/repay/RepayMethodSheet.js';
import { IntroSheet } from '../features/intro/IntroSheet.js';
import { SimulateForm, simItems, canSimulate } from '../features/simulate/SimulateForm.js';
import { HoldingsTable } from '../features/collateral/HoldingsTable.js';

export function LendingZoneShell({ query }) {
  const account = useStore((s) => s.account);
  const simDraft = useStore((s) => s.simDraft);
  const t = COPY.zone;
  // 頁籤：總覽 / 試算（試算結果頁返回時帶 ?tab=simulate）
  const [tab, setTab] = useState(query.tab === 'simulate' ? 'simulate' : 'overview');
  const notAvailable = () => showToast(COPY.common.notAvailable);
  const simulating = tab === 'simulate';

  // 介紹頁：未借款第一次進專區自動從底部開啟；右上「產品說明」也可以打開
  const introShown = useStore((s) => s.introShown);
  const [introOpen, setIntroOpen] = useState(false);
  useEffect(() => {
    if (!account.opened && !introShown) {
      setIntroOpen(true);
      markIntroShown();
    }
  }, []);

  // 頁籤捲到頁首下方、固定住時才顯示陰影（頁面標題還在畫面上時不顯示）
  const [tabsRef, stuck] = useStuck();

  return html`
    <div class=${'page zone-page' + (simulating ? ' zone-page--with-actions' : '')}>
      <${ProductHeader} onBack=${() => navigate('/home')} onClose=${() => navigate('/home')} />

      <div class="zone-title">
        <span class="page-header__slot" aria-hidden="true"></span>
        <h1 class="t-subtitle-bold c-primary">${t.heroTitle}</h1>
        <button class="icon-btn page-header__slot" onClick=${() => setIntroOpen(true)} aria-label="產品說明">
          <${Icon} name="book-info.svg" />
        </button>
      </div>
      <div class=${'zone-tabs' + (stuck ? ' zone-tabs--stuck' : '')} ref=${tabsRef}>
        <${SegmentedTabs} tabs=${t.tabs} active=${tab} onChange=${setTab} />
      </div>

      <div class="zone-content">
        ${simulating
          ? html`<${SimulateForm} />`
          : account.opened
          ? html`<${ZoneOverview} account=${account} />`
          : html`<${ZoneIntro} account=${account} />`}
      </div>

      ${simulating &&
      html`
        <${BottomActions}>
          <${Button} disabled=${!canSimulate(simItems(simDraft))} onClick=${() => navigate('/simulate/result')}>${COPY.simulate.submit}<//>
        <//>
      `}
      <${IntroSheet}
        open=${introOpen}
        onClose=${() => setIntroOpen(false)}
        onSimulate=${() => { setIntroOpen(false); setTab('simulate'); scrollTo(0, 0); }}
      />
    </div>
  `;
}

/** 已借款：專區總覽 */
function ZoneOverview({ account }) {
  const t = COPY.zone;
  const [repayOpen, setRepayOpen] = useState(false);
  return html`
    <div class="zone-overview">
      <p class="t-caption-regular c-secondary">${COPY.account.updatedAt} ${dateTime()}</p>
      <${LendingSummaryCard} variant="zone" />
      <div class="zone-overview__notice"><${DueSoonNotice} /></div>
    </div>

    <${QuickActions} onRepay=${() => setRepayOpen(true)} />
    <${RepayMethodSheet} open=${repayOpen} onClose=${() => setRepayOpen(false)} />

    <section class="zone-importable">
      <div class="zone-section-head">
        <${SectionHeader}
          title=${t.importableTitle}
          action=${{ label: t.viewAll, onClick: () => navigate('/records?tab=collateral&sub=unpledged') }}
          desc=${html`${t.importableHint} <span class="n-body-bold c-primary">${twd(importablePotential(account))}</span>`}
        />
      </div>
      <${HoldingsTable} holdings=${groupHoldings(account).eligible} limit=${4} />
    </section>
  `;
}

/** 尚未借款：專區初始頁 */
function ZoneIntro({ account }) {
  const t = COPY.zone;
  const notAvailable = () => showToast(COPY.common.notAvailable);
  const [keyword, setKeyword] = useState('');
  return html`
    <div class="zone-intro">
      <${LoanIntroCard} variant="zone" />
    </div>

    <section class="zone-holdings">
      <div class="zone-holdings__head">
        <${SectionHeader} title=${t.holdingsTitle} />
        <div class="zone-holdings__search">
          <${SearchField} onSurface value=${keyword} onChange=${setKeyword} placeholder=${t.searchPlaceholder} />
          <${Button} variant="text" onClick=${notAvailable}>${t.multiImport}<//>
        </div>
      </div>
      <!-- 還沒借款：匯入 = 首次借款流程，預先勾選該檔全部張數 -->
      <${HoldingsTable}
        holdings=${groupHoldings(account).eligible.filter((h) => !keyword || h.code.includes(keyword) || stockName(h.code).includes(keyword))}
        onImport=${(code) => startFlow('newAccountLoan', { query: { code } })}
      />
      <div class="zone-holdings__later">
        <${InlineAction} desc=${t.importLater.desc} label=${t.importLater.label} onClick=${notAvailable} />
      </div>
    </section>
  `;
}
