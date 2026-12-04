// ─────────────────────────────────────
// 会话入口来源归因（first-party cookie apirank_src）
// 解决「AI/搜索来源→联盟点击」归因断链：utm 翻一页就丢，referer 只剩落地页直接点击。
// 首访判定一次写 session cookie，/go 服务端读它落 click_logs.traffic_source。
// 优先级：utm_source > 外部 referrer 域名 > direct。会话内不覆盖（保入口口径）。
// ─────────────────────────────────────
(function () {
  if (/(?:^|;\s*)apirank_src=/.test(document.cookie)) return;
  let src = new URLSearchParams(location.search).get('utm_source') || '';
  if (!src && document.referrer) {
    try {
      const h = new URL(document.referrer).hostname;
      if (h && h !== location.hostname) src = h;
    } catch (e) { /* 无效 referrer 忽略 */ }
  }
  src = (src || 'direct').toLowerCase().replace(/[^a-z0-9._:-]/g, '').slice(0, 32) || 'direct';
  document.cookie = 'apirank_src=' + src + '; path=/; SameSite=Lax';
})();

// ─────────────────────────────────────
// GA4 事件埋点 helper
// ─────────────────────────────────────
function sendEvent(name, params) {
  if (typeof gtag === 'function') {
    gtag('event', name, Object.assign({ transport_type: 'beacon' }, params || {}));
  }
}

// ─────────────────────────────────────
// 收藏本站
// ─────────────────────────────────────
function showBookmarkToast() {
  const toast = document.getElementById('bk-toast');
  if (!toast) return;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

document.addEventListener('DOMContentLoaded', () => {
  // 收藏按钮
  const btn = document.getElementById('bookmark-btn');
  if (btn) {
    btn.addEventListener('click', () => {
      sendEvent('bookmark_click', { page: location.pathname });
      if (window.external && 'AddFavorite' in window.external) {
        try { window.external.AddFavorite(location.href, document.title); }
        catch (e) { showBookmarkToast(); }
      } else {
        showBookmarkToast();
      }
    });
  }

  // 顶部公告条：收藏 + 关闭（关闭标记 7 天，读取在 base.html 的 <head> 里做）
  const nbBk = document.getElementById('notice-bar-bk');
  if (nbBk) {
    nbBk.addEventListener('click', () => {
      sendEvent('bookmark_click', { page: location.pathname, source: 'notice_bar' });
      showBookmarkToast();
    });
  }
  const nbClose = document.getElementById('notice-bar-close');
  if (nbClose) {
    nbClose.addEventListener('click', () => {
      const bar = document.getElementById('notice-bar');
      if (bar) bar.style.display = 'none';
      try { localStorage.setItem('nb_dismiss_domain', String(Date.now())); } catch (e) { /* 隐私模式忽略 */ }
    });
  }

  // 申请收录字数计数
  const introText = document.getElementById('intro-text');
  const introCount = document.getElementById('intro-count');
  if (introText && introCount) {
    introText.addEventListener('input', () => {
      const len = introText.value.length;
      introCount.textContent = len + '/50';
      introCount.classList.toggle('ok', len >= 50);
    });
  }

  // ─── 全局点击监听：affiliate 跳转 ───
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="/go/"]');
    if (a) {
      const slug = a.getAttribute('href').replace('/go/', '');
      sendEvent('click_affiliate', {
        provider: slug,
        sort: new URLSearchParams(location.search).get('sort') || 'score',
        filter_model: new URLSearchParams(location.search).get('model') || 'all',
      });
    }
  });

  // ─── 表单提交事件 ───
  const applyForm = document.querySelector('form[action="/apply"]');
  if (applyForm) {
    setupApplyCoopCheck(applyForm);
    setupApplyMonthlyVisitsOther(applyForm);
  }
  const feedbackForm = document.querySelector('form[action="/feedback"]');
  if (feedbackForm) {
    feedbackForm.addEventListener('submit', () => sendEvent('feedback_submit', { page: 'about' }));
  }

  // ─── 筛选 / 排序点击（链接是 <a href="?...">，跳转前 send beacon） ───
  document.querySelectorAll('.chip').forEach(el => {
    el.addEventListener('click', () => {
      const m = new URL(el.href).searchParams.get('model');
      if (m) sendEvent('filter_model', { value: m });
    });
  });
  document.querySelectorAll('.sort-btn').forEach(el => {
    el.addEventListener('click', () => {
      const s = new URL(el.href).searchParams.get('sort');
      if (s) sendEvent('sort_change', { value: s });
    });
  });

  // ─── 复制链接（ROI 4：拆 direct 流量） ───
  // 任何带 .copy-link-btn 的按钮点击后，复制当前页 URL 并附 UTM。
  // UTM 让"直接流量 57%"中私域分享部分可在 GA4 里识别出来。
  // 不弹原生 share sheet（与 verify_yourself 的 navigator.share 区分定位）。
  document.querySelectorAll('.copy-link-btn').forEach(el => {
    el.addEventListener('click', async (e) => {
      e.preventDefault();
      const url = new URL(location.href);
      // 已有 utm 不覆盖（不破坏入站 utm 链路）
      if (!url.searchParams.has('utm_source')) {
        url.searchParams.set('utm_source', 'share');
        url.searchParams.set('utm_medium', 'copy');
      }
      const text = url.toString();
      try {
        await navigator.clipboard.writeText(text);
        const orig = el.textContent;
        el.textContent = '✓ 已复制';
        el.classList.add('copied');
        setTimeout(() => { el.textContent = orig; el.classList.remove('copied'); }, 1800);
        sendEvent('copy_share_link', { page: location.pathname });
      } catch (err) {
        // 老浏览器 fallback：提示用户手动复制
        prompt('复制以下链接分享给朋友：', text);
      }
    });
  });

  // ─── 复制优惠码 ───
  // .copy-code-btn（详情页 coupon-box 大按钮 + 首页/排行榜卡片 coupon-chip 紧凑版共用）
  document.querySelectorAll('.copy-code-btn').forEach(el => {
    el.addEventListener('click', async (e) => {
      e.preventDefault();
      const code = el.dataset.code;
      try {
        await navigator.clipboard.writeText(code);
        const orig = el.textContent;
        el.textContent = '✓ 已复制';
        el.classList.add('copied');
        setTimeout(() => { el.textContent = orig; el.classList.remove('copied'); }, 1800);
        sendEvent('copy_coupon_code', { slug: el.dataset.slug, page: location.pathname });
      } catch (err) {
        prompt('复制以下优惠码：', code);
      }
    });
  });

  // ─── 滚动深度（25% / 50% / 75% / 100%） ───
  const milestones = [25, 50, 75, 100];
  const fired = new Set();
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = Math.round(((h.scrollTop + h.clientHeight) / h.scrollHeight) * 100);
    milestones.forEach(m => {
      if (pct >= m && !fired.has(m)) {
        fired.add(m);
        sendEvent('scroll_depth', { percent: m });
      }
    });
  }, { passive: true });
});

// ─────────────────────────────────────
// /apply 注册用户数「其他」：只有选中「其他」时旁边的输入框才可填，否则禁用（灰掉）。
// ─────────────────────────────────────
function setupApplyMonthlyVisitsOther(form) {
  const input = document.getElementById('mv-other-input');
  if (!input) return;
  const radios = form.querySelectorAll('input[type="radio"][name="monthly_visits"]');
  function sync() {
    const otherRadio = document.getElementById('mv-other-radio');
    const on = !!(otherRadio && otherRadio.checked);
    input.disabled = !on;
    if (on) { input.focus(); } else { input.value = ''; }
  }
  radios.forEach(r => r.addEventListener('change', sync));
}

// ─────────────────────────────────────
// /apply 合作方式提交前预检：大模型判「合作方式」是否写明具体分佣比例/拉新奖励。
// 只有大模型明确判笼统才拦；判具体/超时/网络错/不支持 fetch → 直接放行提交
// （服务端 /apply 仍有权威硬闸兜底，前端只是即时提示、不丢已填内容）。
// ─────────────────────────────────────
function setupApplyCoopCheck(form) {
  const remark = form.querySelector('textarea[name="remark"]');
  const hint = document.getElementById('coop-hint');       // 合作方式框下方：指明改哪里
  const status = document.getElementById('coop-status');   // 提交按钮下方：主反馈（用户正盯着这）
  let okText = null;      // 已通过预检的文本，未变则直接提交（不重复预检）

  // 合作方式框下方提示（kind: 'block'红 / 'weak'橙）
  function clearHint() {
    if (hint) {
      hint.style.display = 'none';
      hint.textContent = '';
      hint.classList.remove('coop-hint-weak', 'coop-hint-info');
    }
  }
  function showHint(text, kind) {
    if (!hint) return;
    hint.textContent = text;
    hint.classList.toggle('coop-hint-weak', kind === 'weak');
    hint.style.display = '';
  }
  // 按钮下方状态条（kind: 'loading'蓝动画 / 'ok'绿 / 'block'红 / 'weak'橙）
  function setStatus(text, kind) {
    if (!status) return;
    status.textContent = text;
    status.className = 'coop-status coop-status-' + kind;
    status.style.display = '';
  }
  function clearStatus() {
    if (status) { status.style.display = 'none'; status.textContent = ''; status.className = 'coop-status'; }
  }
  // 用户编辑合作方式 → 清掉旧提示、作废上次预检 / 软提醒确认
  if (remark) {
    remark.addEventListener('input', () => {
      clearHint(); clearStatus(); okText = null;
    });
  }

  // 报错：按钮旁状态条给结论、合作方式框下方给"改哪里"，并把视线拉回合作方式框
  function fail(statusText, kind, hintText) {
    setStatus(statusText, kind);
    showHint(hintText, kind);
    const btn = form.querySelector('.form-submit');
    if (btn) { btn.disabled = false; if (btn.dataset.label) btn.textContent = btn.dataset.label; }
    if (remark) {
      try { remark.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (_) {}
      remark.focus();
    }
  }

  // AJAX 提交：成功就在按钮旁状态条**原地**反馈（不整页跳转，视线不离开提交按钮）。
  // 表单不刷新 → 已填内容还在，可改了再交。网络/解析异常 → 退回原生整页提交，绝不卡住。
  function submitAjax() {
    const btn = form.querySelector('.form-submit');
    if (btn && !btn.dataset.label) btn.dataset.label = btn.textContent;
    if (btn) { btn.disabled = true; btn.textContent = '提交中…'; }
    clearHint();
    setStatus('正在提交…', 'loading');
    sendEvent('apply_submit', { page: 'apply' });
    fetch('/apply', {
      method: 'POST', body: new FormData(form), cache: 'no-store',
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
    })
      .then(r => r.json())
      .then(j => {
        if (btn) { btn.disabled = false; if (btn.dataset.label) btn.textContent = btn.dataset.label; }
        okText = null;
        if (j && j.ok) {
          setStatus('✓ 已收到申请，符合条件的我们会主动联系你。', 'ok');
        } else {
          fail('合作方式需要修改，请看下方提示 ↓', 'block',
               (j && j.error) || '请完善合作方式后再提交。');
        }
      })
      .catch(() => { form.submit(); });  // 兜底：异常 → 原生整页提交
  }

  form.addEventListener('submit', (e) => {
    // 不支持 fetch、没有合作方式框 → 不拦截，走原生提交
    if (!window.fetch || !remark) { sendEvent('apply_submit', { page: 'apply' }); return; }
    const text = (remark.value || '').trim();
    if (!text) { return; }            // 合作方式空 → 交浏览器原生 required 拦截
    if (text === okText) {            // 已通过预检且未改动 → 直接 AJAX 提交（不重复预检）
      e.preventDefault();
      submitAjax();
      return;
    }
    // 其余必填项交给浏览器原生校验，未过则不发起预检（让原生提示先出）
    if (typeof form.reportValidity === 'function' && !form.reportValidity()) {
      e.preventDefault();
      return;
    }

    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    if (btn && !btn.dataset.label) btn.dataset.label = btn.textContent;
    if (btn) { btn.disabled = true; btn.textContent = 'AI 审核中…'; }
    clearHint();
    // 主反馈就在按钮正下方，带动画，明确"在审核、在动"
    setStatus('AI 正在审核合作条件，请稍候…', 'loading');

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 12000);
    fetch('/api/apply/check-remark', {
      method: 'POST', body: new URLSearchParams({ remark: text }), signal: ctrl.signal, cache: 'no-store',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    })
      .then(r => r.json())
      .then(j => {
        clearTimeout(timer);
        if (j && j.ok === false) {
          // 明确判笼统 / 偏低 → 硬拦
          fail('合作方式需要修改，请看下方提示 ↓', 'block',
               j.hint || '请写明具体的分佣比例或拉新奖励。');
        } else {
          // 通过 / 不确定 → AJAX 提交
          okText = text;
          submitAjax();
        }
      })
      .catch(() => {
        // 预检超时 / 网络错 → 直接 AJAX 提交（绝不因预检故障堵住申请）
        clearTimeout(timer);
        okText = text;
        submitAjax();
      });
  });
}

// ─── 渠道类型悬浮气泡（2026-07-24，同步自俄语站）：.ch-help[data-tip] 悬浮显示简介，点击仍跳科普锚点。
// 用 position:fixed 挂 body 下，避免被比价表横向滚动容器裁剪。
(function () {
  let tipEl = null;
  function showTip(a) {
    const txt = a.dataset.tip;
    if (!txt) return;
    hideTip();
    tipEl = document.createElement('div');
    tipEl.className = 'ch-tooltip';
    tipEl.textContent = txt;
    document.body.appendChild(tipEl);
    const r = a.getBoundingClientRect();
    const w = Math.min(320, window.innerWidth - 24);
    tipEl.style.maxWidth = w + 'px';
    const tw = tipEl.offsetWidth, th = tipEl.offsetHeight;
    let left = r.left + r.width / 2 - tw / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - tw - 12));
    let top = r.top - th - 8;
    if (top < 8) top = r.bottom + 8;  // 上方放不下 → 放下方
    tipEl.style.left = left + 'px';
    tipEl.style.top = top + 'px';
  }
  function hideTip() {
    if (tipEl) { tipEl.remove(); tipEl = null; }
  }
  document.addEventListener('mouseover', function (e) {
    const a = e.target.closest('.ch-help[data-tip]');
    if (a) showTip(a);
  });
  document.addEventListener('mouseout', function (e) {
    if (e.target.closest('.ch-help[data-tip]')) hideTip();
  });
  window.addEventListener('scroll', hideTip, { passive: true });
})();
