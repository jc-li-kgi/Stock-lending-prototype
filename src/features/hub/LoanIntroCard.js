// 尚未借款時的方案卡｜Figma：貸款方案卡片
// 用在：股票借貸專區初始頁（variant="zone"）、帳務 › 授信管理（尚未借款）
//   預設：預估庫存可借貸 / 預估每日利息 / 提示條
//   zone：預估庫存可借貸 / 個人優惠利率 / 「匯入擔保品與借款一次搞定 馬上借一筆 ›」（Figma 3630:71575）
import { html } from '../../lib/preact.js';
import { StatGroup, NoticeBar, InlineAction } from '../../components/index.js';
import { useStore } from '../../store.js';
import { startFlow } from '../../flows/flows.js';
import { importablePotential, dailyInterest, LOAN_RULES } from '../../lib/calc.js';
import { wan, num } from '../../lib/format.js';
import { COPY } from '../../content/copy.js';

export function LoanIntroCard({ variant }) {
  const account = useStore((s) => s.account);
  const t = COPY.zone;
  const potential = importablePotential(account);
  const zone = variant === 'zone';
  const loanable = { label: t.introLoanable, value: wan(potential), unit: t.wan, highlight: true };

  return html`
    <section class="card loan-intro-card">
      <p class="t-subtitle-bold c-primary">${t.introTitle}</p>
      ${zone
        ? html`
            <div class="loan-intro-card__body">
              <${StatGroup} items=${[loanable, { label: t.introRate, value: +(LOAN_RULES.rate * 100).toFixed(2), unit: '%' }]} />
              <${InlineAction}
                desc=${t.introAction.desc}
                label=${t.introAction.label}
                chevron
                onClick=${() => startFlow('newAccountLoan')}
              />
            </div>
          `
        : html`
            <${StatGroup} items=${[loanable, { label: t.introDailyInterest, value: num(dailyInterest(potential)), unit: 'TWD' }]} />
            <${NoticeBar}>${t.introNotice}<//>
          `}
    </section>
  `;
}
