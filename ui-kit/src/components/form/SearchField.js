// 搜尋框（膠囊、放大鏡 24、內距 8×16、icon 與文字 8）｜Figma：Atom_SearchBar_Mobile（2565:50437）
// 狀態（Figma 3681:164553）：預設（placeholder）→ 點擊輸入（藍框）→ 輸入中（藍框＋清除 ⓧ）→ 離開輸入框且有文字（無框＋清除 ⓧ）
import { html, useRef, useEffect } from '../../lib/preact.js';
import { SearchIcon } from '../ui/SearchIcon.js';
import { Icon } from '../ui/Icon.js';

/**
 * <SearchField value=${keyword} onChange=${setKeyword} placeholder="搜尋產品關鍵字或代碼" />
 *   預設淡藍底（Option Selected Blue），放在白底上（例如底部彈窗）
 *   onSurface  放在藍底（Surface Blue）頁面上時改白底，否則會看不到搜尋框
 *   autoFocus  出現時直接進入輸入狀態（例如按搜尋 icon 才展開的搜尋框）
 *   typo       輸入文字層級（預設 body-regular；試算選股用 subtitle-regular）
 * 有輸入文字時右側顯示清除 ⓧ：清空文字並保持輸入狀態
 */
export function SearchField({ value, onChange, placeholder, onSurface = false, autoFocus = false, typo = 'body-regular' }) {
  const inputRef = useRef();
  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, []);
  const clear = (e) => {
    e.preventDefault(); // 不讓 label 把點擊轉給 input 以外的地方；清除後繼續輸入
    onChange('');
    inputRef.current?.focus();
  };
  return html`
    <label class=${'search-field' + (onSurface ? ' search-field--on-surface' : '')}>
      <${SearchIcon} />
      <input
        ref=${inputRef}
        class=${'t-' + typo}
        type="search"
        placeholder=${placeholder}
        value=${value}
        onInput=${(e) => onChange(e.currentTarget.value.trim())}
      />
      ${value &&
      html`<button type="button" class="icon-btn search-field__clear" onMouseDown=${(e) => e.preventDefault()} onClick=${clear} aria-label="清除">
        <${Icon} name="cancel-circle.svg" />
      </button>`}
    </label>
  `;
}
