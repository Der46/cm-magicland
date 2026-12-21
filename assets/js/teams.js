// 大佬群 Logo 視窗：頁尾「大佬群」與標題旁印章都會打開，可切換四個隊伍的截圖。
// 隊伍名稱固定不翻譯；其餘文字用 index.html 的 data-i18n。
const LOGO = { name: '大佬群', src: 'mark.webp' };
const TEAMS = [
  { name: 'CM大佬群', src: 'team-cm.webp' },
  { name: 'SOF大佬群', src: 'team-sof.webp' },
  { name: 'Gangster大佬群', src: 'team-gangster.webp' },
  { name: 'CM.B大佬群', src: 'team-cmb.webp' },
];

export function initTeams() {
  const dialog = document.getElementById('mk');
  const img = document.getElementById('mkImg');
  const spots = document.getElementById('mkSpots');
  const hint = document.getElementById('mkHint');
  const tabs = Array.from(dialog.querySelectorAll('.mk__tab'));
  const openers = Array.from(document.querySelectorAll('[data-open-teams]'));

  /** i = -1 顯示 logo，0～3 顯示對應隊伍 */
  function showTeam(i) {
    const { name, src } = i < 0 ? LOGO : TEAMS[i];
    img.src = src;
    img.alt = name;
    img.classList.toggle('is-team', i >= 0);
    spots.hidden = i >= 0;
    hint.style.visibility = i < 0 ? '' : 'hidden'; // 保留位置，版面不跳動
    for (const tab of tabs) {
      const on = Number(tab.dataset.team) === i;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
    }
  }
  const focusTab = (i) => tabs[i + 1].focus({ preventScroll: true });

  // iOS 15.4 以前的 Safari 沒有 <dialog>：改用 open 屬性開關
  const native = typeof dialog.showModal === 'function';
  let opener = null;
  function open(from) {
    opener = from;
    showTeam(-1); // close 事件可能延後觸發，打開前再重設一次
    if (native) { dialog.showModal(); return; }
    dialog.classList.add('mk--fallback');
    dialog.setAttribute('open', '');
    dialog.querySelector('.mk__close').focus();
  }
  function close() {
    if (native) { dialog.close(); return; }
    dialog.removeAttribute('open');
    showTeam(-1);
    if (opener) opener.focus({ preventScroll: true });
  }

  openers.forEach((btn) => btn.addEventListener('click', () => open(btn)));
  dialog.addEventListener('close', () => showTeam(-1));
  dialog.addEventListener('click', (e) => {
    // 內容填滿整個視窗，點到 dialog 本身就是點到背景
    if (e.target === dialog || e.target.closest('.mk__close')) { close(); return; }
    const btn = e.target.closest('[data-team]');
    if (!btn) return;
    const i = Number(btn.dataset.team);
    showTeam(i);
    if (btn.classList.contains('mk__spot')) focusTab(i); // 熱區會隱藏，焦點移到切換列
  });
  dialog.addEventListener('keydown', (e) => {
    if (!e.target.classList.contains('mk__tab')) return;
    const n = tabs.length;
    const at = tabs.indexOf(e.target);
    const next = { ArrowRight: (at + 1) % n, ArrowLeft: (at - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    showTeam(next - 1);
    focusTab(next - 1);
  });
  if (!native) {
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && dialog.hasAttribute('open')) close(); });
    document.addEventListener('click', (e) => {
      if (dialog.hasAttribute('open') && !dialog.contains(e.target) && !e.target.closest('[data-open-teams]')) close();
    });
  }

  showTeam(-1);

  // 網頁載入完再預先載入截圖，不和主要內容搶頻寬
  const preload = () => TEAMS.forEach((team) => { new Image().src = team.src; });
  if (document.readyState === 'complete') preload();
  else addEventListener('load', preload, { once: true });
}
