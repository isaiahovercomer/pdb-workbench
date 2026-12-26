/* Translate interface nodes only; book text, form values and exported data stay intact. */
(function () {
  const dictionary = __PDB_TRANSLATIONS__;
  const originals = new WeakMap();
  let language;
  function saved() { try { return localStorage.getItem('lang'); } catch (_) { return null; } }
  function choose() {
    const value = saved();
    if (value === 'en' || value === 'zh' || value === 'zh-Hant') return value === 'en' ? 'en' : 'zh';
    const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    return list.some(item => typeof item === 'string' && /^zh(?:-|$)/i.test(item)) ? 'zh' : 'en';
  }
  function translated(s) {
    const trimmed = s.trim();
    if (dictionary[trimmed]) return s.replace(trimmed, dictionary[trimmed]);
    const patterns = [
      [/^(\d+) 位元色深$/, '$1-bit color'],
      [/^排程 (\d+)$/, 'Schedule $1'],
      [/^(.+) 全書正文已載入。$/, '$1 full text loaded.'],
      [/^已從書架開啟 (.+)$/, 'Opened from bookshelf: $1'],
      [/^無法加入書架：(.+)$/, 'Could not add to bookshelf: $1'],
      [/^已產生 (.+)，可用 PDB 轉檔工具 開啟並轉換。$/, 'Created $1. Open it in the PDB conversion tool.'],
      [/^已產生 (.+)（(.+) bytes）。$/, 'Created $1 ($2 bytes).'],
      [/^正在讀取第 (\d+) 頁…$/, 'Reading page $1…'],
      [/^正在編排：(.+)$/, 'Arranging: $1'],
      [/^匯入失敗。(.*)$/, 'Import failed. $1'],
      [/^還原失敗。(.*)$/, 'Restore failed. $1'],
      [/^匯出失敗。(.*)$/, 'Export failed. $1'],
      [/^第 (\d+) 章$/, 'Chapter $1'],
      [/^(\d+)\. 第 (\d+) 章$/, '$1. Chapter $2'],
      [/^(\d+) 字元 · 預覽前 400 字元$/, '$1 characters · showing first 400'],
      [/^(\d+) 字元$/, '$1 characters'],
      [/^已將本章 (\d+) 個和弦升半音。$/, 'Transposed $1 chords up a semitone.'],
      [/^已將本章 (\d+) 個和弦降半音。$/, 'Transposed $1 chords down a semitone.'],
      [/^已依頁數上限略過 (\d+) 頁。$/, 'Skipped $1 pages due to the page limit.'],
      [/^已加入 (\d+) 本。$/, 'Added $1 books.'],
      [/^找到 (\d+) 筆結果，顯示前 (\d+) 筆。$/, 'Found $1 results; showing the first $2.'],
      [/^已從開頭繼續 · 第 (\d+) 頁$/, 'Continued from beginning · Page $1'],
      [/^(.+)缺少來源。$/, '$1 is missing a source.'],
      [/^(.+)缺少輸出位置。$/, '$1 is missing an output path.'],
      [/^(.+)的排程日期請使用 YYYY\/MM\/DD HH:MM:SS。$/, 'Use YYYY/MM/DD HH:MM:SS for the schedule date in $1.'],
      [/^(.+)的排程時間格式錯誤。$/, 'Invalid schedule time in $1.'],
      [/^Big5 無法表示「(.+)」。請切換為 UTF-8，或修改此字。$/, 'Big5 cannot represent “$1”. Switch to UTF-8 or change the character.'],
      [/^已選取 (\d+) 個檔案。$/, '$1 files selected.'],
      [/^已選取 (\d+) 本電子書$/, '$1 e-books selected'],
      [/^已加入 (\d+) 章。$/, 'Added $1 chapters.'],
      [/^已依清單順序重建 (\d+) 章。$/, 'Rebuilt $1 chapters in list order.'],
      [/^已收錄 (\d+) 頁，可以下載。$/, '$1 pages included and ready to download.'],
      [/^已匯出 (\d+) 本書的轉檔設定。$/, 'Exported conversion settings for $1 books.'],
      [/^已載入 (\d+) 本書。$/, 'Loaded $1 books.'],
      [/^目前共 (\d+) 本。$/, '$1 books total.'],
      [/^第 (\d+) \/ (\d+) 頁$/, 'Page $1 / $2'],
      [/^第 (\d+) 頁$/, 'Page $1'],
      [/^已載入 (.+)$/, 'Loaded $1'],
      [/^已產生 (.+) 檔。$/, 'Created $1 file.'],
      [/^找不到 (.+)$/, 'Not found: $1'],
      [/^移除「(.+)」？$/, 'Remove “$1”?'],
      [/^從本機書架移除「(.+)」？$/, 'Remove “$1” from the local bookshelf?'],
      [/^第 (\d+) 行來源需為 HTTP\(S\) 網址或 Windows 完整路徑。$/, 'Source on line $1 must be an HTTP(S) URL or absolute Windows path.']
    ];
    for (const [pattern, replacement] of patterns) if (pattern.test(trimmed)) return trimmed.replace(pattern,replacement);
    return s;
  }
  function excluded(node) {
    const parent = node.nodeType === 1 ? node : node.parentElement;
    return !parent || !!parent.closest('[data-no-i18n],script,style,textarea,iframe,dd,#pvTitle,#pvText,#pdrBook,#pdrText,#pdrShelfResults,.bookPreview,#ix-book,[data-bk="list"],#pdrChapter,#pdrShelfBook');
  }
  function applyText(node) {
    if (excluded(node) && !/^(?:\d+\. )?第 \d+ 章$/.test(node.nodeValue.trim()) && !(node.parentElement && node.parentElement.id === 'pvText' && node.nodeValue === '尚未加入內文')) return;
    const previous = originals.get(node);
    if (!previous || (node.nodeValue !== previous.zh && node.nodeValue !== previous.en)) {
      const zh = node.nodeValue, en = translated(zh);
      if (zh === en) { originals.delete(node); return; }
      originals.set(node, {zh, en});
    }
    const entry = originals.get(node), next = language === 'en' ? entry.en : entry.zh;
    if (node.nodeValue !== next) node.nodeValue = next;
  }
  function applyElement(el) {
    if (el.closest('script,style')) return;
    for (const attr of ['placeholder','title','aria-label']) {
      if (!el.hasAttribute(attr)) continue;
      const key = '__pdb_' + attr;
      const value = el.getAttribute(attr);
      let entry = el[key];
      if (!entry || (value !== entry.zh && value !== entry.en)) {
        const en = translated(value);
        if (value === en) continue;
        entry = el[key] = {zh:value,en};
      }
      const next = language === 'en' ? entry.en : entry.zh;
      if (value !== next) el.setAttribute(attr,next);
    }
  }
  function scan(root) {
    if (root.nodeType === Node.TEXT_NODE) { applyText(root); return; }
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
    if (root.nodeType === Node.ELEMENT_NODE) applyElement(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (node.nodeType === Node.ELEMENT_NODE && (node.hidden || /^(SCRIPT|STYLE)$/.test(node.tagName))) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.nodeType === Node.TEXT_NODE) applyText(node); else applyElement(node);
    }
  }
  function setLanguage(next) {
    language = next;
    document.documentElement.lang = language === 'zh' ? 'zh-Hant' : 'en';
    scan(document.documentElement);
  }
  const nativeConfirm = window.confirm;
  window.confirm = function (message) { return nativeConfirm.call(window, language === 'en' ? translated(String(message)) : message); };
  const toggle = document.createElement('button');
  toggle.type = 'button'; toggle.className = 'language-toggle'; toggle.textContent = '中 / EN';
  toggle.setAttribute('aria-label', '中 / EN');
  document.querySelector('header .bar').append(toggle);
  toggle.addEventListener('click', function () {
    const next = language === 'zh' ? 'en' : 'zh';
    try { localStorage.setItem('lang', next); } catch (_) {}
    setLanguage(next);
  });
  setLanguage(choose());
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'characterData') applyText(record.target);
      else if (record.type === 'attributes') { if (record.attributeName === 'hidden' && !record.target.hidden) scan(record.target); else applyElement(record.target); }
      else record.addedNodes.forEach(scan);
    }
  });
  observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','aria-label','hidden']});
})();
