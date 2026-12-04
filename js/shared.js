/* ===================================================================
   全站共享脚本
   Part 1: 本站附加（横批 + 底部弹层 + 收录表单）
   Part 2: 还原原站前端交互（下拉、标签页、展开、复制、提示、记忆）
           全部本地实现，不含统计、不请求原站接口
   =================================================================== */
(function () {
  "use strict";

  var BAR_TEXT = "简约api中转站导航";
  var BAR_URL = "https://www.veridrop.cn";
  var SHEET_KEY = "zq_veridrop_sheet";

  function rootPrefix() {
    var r = document.body ? document.body.getAttribute("data-root") : "";
    return r || "";
  }

  /* ================= 头顶横批 ================= */
  function insertBar() {
    if (document.getElementById("veridrop-bar")) return;

    var bar = document.createElement("div");
    bar.id = "veridrop-bar";
    var label = document.createElement("span");
    label.className = "veridrop-bar-label";
    label.textContent = BAR_TEXT;
    var a = document.createElement("a");
    a.className = "veridrop-bar-link";
    a.href = BAR_URL;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = "www.veridrop.cn";
    bar.appendChild(label);
    bar.appendChild(a);

    var spacer = document.createElement("div");
    spacer.id = "veridrop-bar-spacer";
    spacer.setAttribute("aria-hidden", "true");

    // 横批必须是 body 第一个子节点
    document.body.insertBefore(bar, document.body.firstChild);
    // 占位块紧跟横批：插入到横批之后
    if (bar.nextSibling) {
      document.body.insertBefore(spacer, bar.nextSibling);
    } else {
      document.body.appendChild(spacer);
    }

    function resize() {
      var h = bar.getBoundingClientRect().height;
      spacer.style.height = h + "px";
      document.documentElement.style.setProperty("--veridrop-bar-h", h + "px");
    }
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("orientationchange", resize);
  }

  /* ================= 底部弹层 ================= */
  function sheetSeen() {
    try {
      return sessionStorage.getItem(SHEET_KEY) === "1" ||
             localStorage.getItem(SHEET_KEY) === "1";
    } catch (e) { return false; }
  }

  function markSeen(which) {
    try { window[which].setItem(SHEET_KEY, "1"); } catch (e) { /* 忽略 */ }
  }

  function showSheet() {
    if (sheetSeen() || document.getElementById("veridrop-sheet")) return;

    var sheet = document.createElement("div");
    sheet.id = "veridrop-sheet";
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-modal", "true");

    var mask = document.createElement("div");
    mask.className = "veridrop-sheet-mask";

    var panel = document.createElement("div");
    panel.className = "veridrop-sheet-panel";

    var title = document.createElement("div");
    title.className = "veridrop-sheet-title";
    title.textContent = BAR_TEXT;

    var link = document.createElement("a");
    link.className = "veridrop-sheet-link";
    link.href = BAR_URL;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "www.veridrop.cn";

    var close = document.createElement("button");
    close.type = "button";
    close.className = "veridrop-sheet-close";
    close.textContent = "关闭";

    panel.appendChild(title);
    panel.appendChild(link);
    panel.appendChild(close);
    sheet.appendChild(mask);
    sheet.appendChild(panel);
    document.body.appendChild(sheet);
    markSeen("sessionStorage");

    function hide() {
      if (sheet.parentNode) sheet.parentNode.removeChild(sheet);
      markSeen("localStorage");
    }
    close.addEventListener("click", hide);
    mask.addEventListener("click", hide);
  }

  /* ================= 原站交互 1：公告条 ================= */
  function initNoticeBar() {
    // 关闭后 7 天内不再显示
    try {
      var t = localStorage.getItem("nb_dismiss_domain");
      if (t && Date.now() - (+t) < 7 * 864e5) {
        document.documentElement.classList.add("nb-hidden");
      }
    } catch (e) { /* 忽略 */ }

    var close = document.getElementById("notice-bar-close");
    if (close) {
      close.addEventListener("click", function () {
        var bar = document.getElementById("notice-bar");
        if (bar) bar.style.display = "none";
        try { localStorage.setItem("nb_dismiss_domain", String(Date.now())); } catch (e) {}
      });
    }

    var bk = document.getElementById("notice-bar-bk");
    if (bk) bk.addEventListener("click", showBookmarkToast);
  }

  /* ================= 原站交互 2：收藏提示 ================= */
  function showBookmarkToast() {
    var toast = document.getElementById("bk-toast");
    if (!toast) return;
    toast.classList.add("show");
    window.setTimeout(function () { toast.classList.remove("show"); }, 3000);
  }

  function initBookmark() {
    var btn = document.getElementById("bookmark-btn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      if (window.external && "AddFavorite" in window.external) {
        try {
          window.external.AddFavorite(location.href, document.title);
          return;
        } catch (e) { /* 回退到提示 */ }
      }
      showBookmarkToast();
    });
  }

  /* ================= 原站交互 3：导航「模型比价」下拉 ================= */
  function initNavDrop() {
    var d = document.getElementById("nav-price-drop");
    if (!d) return;
    var btn = d.querySelector(".nav-drop-btn");
    var menu = d.querySelector(".nav-drop-menu");
    if (!btn || !menu) return;

    // 菜单挪到 body 下，避免被移动端导航横滑容器裁剪
    document.body.appendChild(menu);

    function close() {
      menu.hidden = true;
      btn.classList.remove("nd-open");
      btn.setAttribute("aria-expanded", "false");
    }

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (!menu.hidden) { close(); return; }
      menu.hidden = false;
      btn.classList.add("nd-open");
      btn.setAttribute("aria-expanded", "true");
      var r = btn.getBoundingClientRect();
      menu.style.position = "fixed";
      menu.style.top = (r.bottom + 4) + "px";
      var w = menu.offsetWidth || 260;
      menu.style.left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8)) + "px";
    });

    document.addEventListener("click", function (e) {
      if (!menu.hidden && !menu.contains(e.target)) close();
    });
    window.addEventListener("scroll", function () {
      if (!menu.hidden) close();
    }, { passive: true });
    window.addEventListener("resize", function () {
      if (!menu.hidden) close();
    });
  }

  /* ================= 原站交互 4：「实测详情」展开 ================= */
  function initExpanders() {
    var arrows = document.querySelectorAll(".pv-arrow");
    for (var i = 0; i < arrows.length; i++) {
      (function (btn) {
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          var target = document.getElementById(btn.dataset.target);
          if (!target) return;
          var willOpen = target.hidden;
          target.hidden = !willOpen;
          btn.textContent = willOpen ? "收起实测 ▴" : "实测详情 ▾";
          btn.classList.toggle("open", willOpen);
        });
      })(arrows[i]);
    }

    // 展开区内点一下也能收起（链接/按钮/summary/表单元素/选中文字不算）
    var expands = document.querySelectorAll(".pv-expand");
    for (var k = 0; k < expands.length; k++) {
      (function (x) {
        x.addEventListener("click", function (e) {
          if (e.target.closest && e.target.closest("a, button, summary, input, select, textarea")) return;
          var sel = window.getSelection && window.getSelection();
          if (sel && String(sel).trim()) return;
          if (x.hidden) return;
          var btn = document.querySelector('.pv-arrow[data-target="' + x.id + '"]');
          if (btn) btn.click();
        });
      })(expands[k]);
    }

    // 鹈鹕缩略图等于点本行「实测详情」
    var thumbs = document.querySelectorAll(".pv-pel-thumb");
    for (var t = 0; t < thumbs.length; t++) {
      (function (el) {
        el.addEventListener("click", function (e) {
          e.stopPropagation();
          var tid = el.dataset.target;
          if (!tid) {
            var row = el.closest ? el.closest("tr, .card") : null;
            var ab = row ? row.querySelector(".pv-arrow") : null;
            if (ab) ab.click();
            return;
          }
          var btn = document.querySelector('.pv-arrow[data-target="' + tid + '"]');
          if (btn) btn.click();
        });
      })(thumbs[t]);
    }

    // .bx-expand 展开按钮
    var bx = document.querySelectorAll(".bx-expand");
    for (var j = 0; j < bx.length; j++) {
      (function (btn) {
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          var target = document.getElementById(btn.dataset.target);
          if (!target) return;
          target.hidden = !target.hidden;
        });
      })(bx[j]);
    }
  }

  /* ================= 原站交互 5：详情页标签页 + 厂牌二级 tab ================= */
  function initDetailTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll("[data-dtab]"));
    var panels = Array.prototype.slice.call(document.querySelectorAll("[data-dtab-panel]"));

    if (tabs.length > 1) {
      var keys = tabs.map(function (t) { return t.dataset.dtab; });

      var show = function (key) {
        tabs.forEach(function (t) {
          var on = t.dataset.dtab === key;
          t.classList.toggle("active", on);
          t.setAttribute("aria-selected", on ? "true" : "false");
        });
        panels.forEach(function (pl) { pl.hidden = pl.dataset.dtabPanel !== key; });
      };

      tabs.forEach(function (t) {
        t.addEventListener("click", function () {
          show(t.dataset.dtab);
          try { history.replaceState(null, "", "#" + t.dataset.dtab); } catch (e) {}
        });
      });

      // 带锚点进来（/p/x#plans）直接落到那个 tab
      var hash = (location.hash || "").slice(1);
      if (hash && keys.indexOf(hash) >= 0) {
        show(hash);
        var el = document.getElementById(hash) ||
                 document.querySelector('[data-dtab-panel="' + hash + '"]');
        if (el && el.scrollIntoView) el.scrollIntoView();
      } else if (tabs.length) {
        // 没有锚点时默认显示第一个
        show(keys[0]);
      }
    }

    // 厂牌二级 tab（"all" = 全部厂牌一起显示）
    var bt = Array.prototype.slice.call(document.querySelectorAll("[data-btab]"));
    var bp = Array.prototype.slice.call(document.querySelectorAll("[data-btab-panel]"));
    bt.forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.dataset.btab;
        bt.forEach(function (x) { x.classList.toggle("active", x === b); });
        bp.forEach(function (pl) { pl.hidden = !(k === "all" || pl.dataset.btabPanel === k); });
      });
    });
  }

  /* ================= 原站交互 6：举报表单切换 ================= */
  function initReportToggle() {
    var btns = document.querySelectorAll("[data-rtoggle]");
    if (!btns.length) return;

    for (var i = 0; i < btns.length; i++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var t = btn.dataset.rtoggle;
          var forms = document.querySelectorAll(".report-form");
          for (var k = 0; k < forms.length; k++) forms[k].hidden = true;
          var f = document.getElementById("rform-" + t);
          if (f) {
            f.hidden = false;
            var ta = f.querySelector("textarea");
            if (ta) ta.focus();
          }
        });
      })(btns[i]);
    }
  }

  /* ================= 原站交互 7：复制（优惠码 / 代码块 / 链接） ================= */
  function flashCopied(el, orig, label) {
    el.textContent = label || "✓ 已复制";
    el.classList.add("copied");
    window.setTimeout(function () {
      el.textContent = orig;
      el.classList.remove("copied");
    }, 1800);
  }

  function copyText(text, onOk, onFail) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onOk).catch(onFail);
      return;
    }
    // 回退：临时 textarea + execCommand
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      onOk();
    } catch (e) {
      onFail();
    }
  }

  function initCopyCode() {
    // 优惠码
    var btns = document.querySelectorAll(".copy-code-btn");
    for (var i = 0; i < btns.length; i++) {
      (function (el) {
        el.addEventListener("click", function (e) {
          e.preventDefault();
          var code = el.dataset.code || "";
          var orig = el.textContent;
          copyText(code, function () { flashCopied(el, orig); }, function () {
            window.prompt("复制以下优惠码：", code);
          });
        });
      })(btns[i]);
    }

    // 降智测试页的「复制」按钮：.jz-copy[data-copy="元素id"]
    var jz = document.querySelectorAll(".jz-copy[data-copy]");
    for (var j = 0; j < jz.length; j++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var box = document.getElementById(btn.getAttribute("data-copy"));
          if (!box) return;
          var clone = box.cloneNode(true);
          var inner = clone.querySelectorAll("button");
          for (var k = 0; k < inner.length; k++) inner[k].remove();
          var orig = btn.textContent;
          copyText(clone.textContent.trim(), function () { flashCopied(btn, orig, "已复制"); },
                   function () { flashCopied(btn, orig, "复制失败"); });
        });
      })(jz[j]);
    }

    // 分享按钮
    var share = document.getElementById("jz-share");
    if (share) {
      share.addEventListener("click", function () {
        var url = location.origin + location.pathname;
        if (navigator.share) {
          navigator.share({ title: document.title, url: url }).catch(function () {});
        } else {
          var orig = share.textContent;
          copyText(url, function () { flashCopied(share, orig, "已复制"); },
                   function () { flashCopied(share, orig, "复制失败"); });
        }
      });
    }

    // 复制页面链接
    var links = document.querySelectorAll(".copy-link-btn");
    for (var m = 0; m < links.length; m++) {
      (function (el) {
        el.addEventListener("click", function (e) {
          e.preventDefault();
          var orig = el.textContent;
          copyText(location.href, function () { flashCopied(el, orig); }, function () {
            window.prompt("复制以下链接分享给朋友：", location.href);
          });
        });
      })(links[m]);
    }
  }

  /* ================= 原站交互 10：官方方案页地区/厂家筛选 ================= */
  function initPlanFilter() {
    var regionChips = document.getElementById("op-region-chips");
    var sellerChipsEl = document.getElementById("op-seller-chips");
    if (!regionChips || !sellerChipsEl) return;

    var rows = Array.prototype.slice.call(document.querySelectorAll(".op-row"));
    var empty = document.getElementById("op-empty");
    var table = document.getElementById("op-table");
    var state = { region: "foreign", seller: null };

    // 厂家清单从已有行数据里取，避免另编一份
    var sellersByRegion = {};
    rows.forEach(function (r) {
      var reg = r.dataset.region || "";
      var s = r.dataset.seller || "";
      if (!reg || !s) return;
      sellersByRegion[reg] = sellersByRegion[reg] || [];
      if (sellersByRegion[reg].indexOf(s) < 0) sellersByRegion[reg].push(s);
    });

    // 初始地区取第一个 chip，保持与原站一致
    var firstRegion = regionChips.querySelector(".op-chip");
    if (firstRegion && firstRegion.dataset.region) state.region = firstRegion.dataset.region;

    function renderSellerChips() {
      var names = sellersByRegion[state.region] || [];
      sellerChipsEl.innerHTML = "";

      function mk(label, value) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "op-chip" + ((state.seller === value) ? " active" : "");
        b.textContent = label;
        b.dataset.seller = value === null ? "" : value;
        sellerChipsEl.appendChild(b);
      }
      mk("全部", null);
      names.forEach(function (n) { mk(n, n); });
    }

    function applyFilter() {
      var visible = 0;
      rows.forEach(function (row) {
        var regionMatch = row.dataset.region === state.region;
        var sellerMatch = state.seller === null || row.dataset.seller === state.seller;
        var show = regionMatch && sellerMatch;
        row.classList.toggle("op-hidden", !show);
        if (show) visible++;
      });
      if (empty) empty.style.display = visible === 0 ? "" : "none";
      if (table) table.style.display = visible === 0 ? "none" : "";
    }

    regionChips.addEventListener("click", function (e) {
      var btn = e.target.closest && e.target.closest(".op-chip");
      if (!btn || !btn.dataset.region) return;
      state.region = btn.dataset.region;
      state.seller = null;
      var all = regionChips.querySelectorAll(".op-chip");
      for (var i = 0; i < all.length; i++) {
        all[i].classList.toggle("active", all[i].dataset.region === state.region);
      }
      renderSellerChips();
      applyFilter();
    });

    sellerChipsEl.addEventListener("click", function (e) {
      var btn = e.target.closest && e.target.closest(".op-chip");
      if (!btn) return;
      state.seller = btn.dataset.seller || null;
      var all = sellerChipsEl.querySelectorAll(".op-chip");
      for (var i = 0; i < all.length; i++) {
        var match = (state.seller === null && all[i].dataset.seller === "") ||
                    (state.seller !== null && all[i].dataset.seller === state.seller);
        all[i].classList.toggle("active", match);
      }
      applyFilter();
    });

    renderSellerChips();
    applyFilter();
  }

  /* ================= 原站交互 8：渠道类型悬浮气泡 ================= */
  function initChannelTip() {
    var tipEl = null;

    function hideTip() {
      if (tipEl) { tipEl.remove(); tipEl = null; }
    }

    function showTip(a) {
      var txt = a.dataset.tip;
      if (!txt) return;
      hideTip();
      tipEl = document.createElement("div");
      tipEl.className = "ch-tooltip";
      tipEl.textContent = txt;
      document.body.appendChild(tipEl);

      var r = a.getBoundingClientRect();
      tipEl.style.maxWidth = Math.min(320, window.innerWidth - 24) + "px";
      var tw = tipEl.offsetWidth, th = tipEl.offsetHeight;
      var left = Math.max(12, Math.min(r.left + r.width / 2 - tw / 2, window.innerWidth - tw - 12));
      var top = r.top - th - 8;
      if (top < 8) top = r.bottom + 8;
      tipEl.style.left = left + "px";
      tipEl.style.top = top + "px";
    }

    document.addEventListener("mouseover", function (e) {
      var a = e.target.closest && e.target.closest(".ch-help[data-tip]");
      if (a) showTip(a);
    });
    document.addEventListener("mouseout", function (e) {
      if (e.target.closest && e.target.closest(".ch-help[data-tip]")) hideTip();
    });
    window.addEventListener("scroll", hideTip, { passive: true });
  }

  /* ================= 原站交互 9：申请页字数与联动 ================= */
  function initApplyForm() {
    var intro = document.getElementById("intro-text");
    var count = document.getElementById("intro-count");
    if (intro && count) {
      intro.addEventListener("input", function () {
        var len = intro.value.length;
        count.textContent = len + "/50";
        count.classList.toggle("ok", len >= 50);
      });
    }

    var otherInput = document.getElementById("mv-other-input");
    if (otherInput) {
      var radios = document.querySelectorAll('input[type="radio"][name="monthly_visits"]');
      function sync() {
        var o = document.getElementById("mv-other-radio");
        var on = !!(o && o.checked);
        otherInput.disabled = !on;
        if (on) { otherInput.focus(); } else { otherInput.value = ""; }
      }
      for (var i = 0; i < radios.length; i++) radios[i].addEventListener("change", sync);
      sync();
    }
  }

  /* ================= 收录表单（本站） ================= */
  function collectForm(form) {
    var fields = {};
    var multi = {};
    var els = form.querySelectorAll("input, textarea, select");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var name = el.getAttribute("name");
      if (!name) continue;
      if (el.type === "checkbox") {
        if (el.checked) {
          multi[name] = multi[name] || [];
          multi[name].push(el.value);
        }
        continue;
      }
      if (el.type === "radio") {
        if (el.checked) fields[name] = el.value;
        continue;
      }
      fields[name] = el.value;
    }
    Object.keys(multi).forEach(function (k) {
      fields[k] = multi[k].join("、");
    });
    return fields;
  }

  function initMailForm(form) {
    var kind = form.getAttribute("data-mail") || "submit";
    var errEl = form.querySelector(".mf-error");
    var okEl = form.querySelector(".mf-ok");
    var btn = form.querySelector('button[type="submit"]');
    var okText = "收录申请已发到邮箱，我们会查看。";

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (errEl) errEl.textContent = "";
      if (okEl) okEl.textContent = "";

      var fields = collectForm(form);
      var missing = ["name", "url", "contact"].filter(function (k) {
        return !fields[k] || !String(fields[k]).trim();
      });
      if (missing.length) {
        if (errEl) errEl.textContent = "请填写：站点名称、站点网址、联系方式。";
        return;
      }

      // 蜜罐：有值就假装成功，不发信
      if (fields.hp_field) {
        if (okEl) okEl.textContent = okText;
        form.reset();
        return;
      }

      if (btn) btn.disabled = true;
      fetch(rootPrefix() + "api/mail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: kind, fields: fields })
      })
        .then(function (res) {
          if (!res.ok) throw new Error("bad status");
          return res.json();
        })
        .then(function () {
          if (okEl) okEl.textContent = okText;
          form.reset();
        })
        .catch(function () {
          if (errEl) {
            errEl.innerHTML = '发送失败。请用 <code>python server.py</code> 打开本站后再试，' +
              '或直接发邮件到 <a href="mailto:2201219073@qq.com">2201219073@qq.com</a>。';
          }
        })
        .then(function () {
          if (btn) btn.disabled = false;
        });
    });
  }

  /* ================= 原站交互 11：站内反馈 / 举报 / 纠错表单 ================= */
  function initReportForms() {
    var forms = document.querySelectorAll("form.report-form, form[action$='/report']");
    for (var i = 0; i < forms.length; i++) {
      (function (form) {
        if (form.dataset.veridropBound) return;
        form.dataset.veridropBound = "1";

        form.addEventListener("submit", function (e) {
          e.preventDefault();

          var textarea = form.querySelector("textarea");
          var desc = textarea ? String(textarea.value || "").trim() : "";
          var errEl = form.querySelector(".vf-error");
          var okEl = form.querySelector(".vf-ok");

          if (errEl) errEl.textContent = "";
          if (okEl) okEl.textContent = "";

          if (!desc) {
            if (errEl) errEl.textContent = "请填写问题描述。";
            else window.alert("请填写问题描述。");
            if (textarea) textarea.focus();
            return;
          }

          // 蜜罐
          var hp = form.querySelector('input[name="website"]');
          if (hp && String(hp.value || "").trim()) {
            if (okEl) okEl.textContent = "反馈已提交，谢谢。";
            else window.alert("反馈已提交，谢谢。");
            form.reset();
            return;
          }

          var contactEl = form.querySelector('input[name="contact"], input[name="qq"]');
          var pageEl = document.querySelector("main h1");

          var fields = {
            name: (pageEl ? pageEl.textContent.trim() : document.title) || "站点反馈",
            url: location.href,
            contact: contactEl ? String(contactEl.value || "").trim() : "",
            description: desc,
            note: "反馈类型：" + (form.querySelector('input[name="report_type"]') ?
                  (form.querySelector('input[name="report_type"]').value || "") : "")
          };

          var btn = form.querySelector('button[type="submit"], .form-submit, .btn-primary');
          var origText = btn ? btn.textContent : "";
          if (btn) { btn.disabled = true; btn.textContent = "提交中…"; }

          fetch(rootPrefix() + "api/mail", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ kind: "feedback", fields: fields })
          })
            .then(function (res) {
              if (!res.ok) throw new Error("bad");
              return res.json();
            })
            .then(function () {
              var msg = "反馈已提交，谢谢。";
              if (okEl) okEl.textContent = msg; else window.alert(msg);
              form.reset();
              form.hidden = true;
            })
            .catch(function () {
              var msg = "提交失败。请用 python server.py 打开本站后再试，或发邮件到 2201219073@qq.com。";
              if (errEl) errEl.textContent = msg; else window.alert(msg);
            })
            .then(function () {
              if (btn) { btn.disabled = false; btn.textContent = origText; }
            });
        });
      })(forms[i]);
    }
  }

  /* ================= 原站交互 12：verify-yourself 模型实测 ================= */
  // 页面里可能残留内联 onsubmit 引用它，补一个全局定义避免 ReferenceError
  if (typeof window.vy_form_start_ts === "undefined") {
    window.vy_form_start_ts = Date.now();
  }

  var VY_FAM_HINT = {
    gpt6astra: { submit: "约 40–60 秒", loading: "正在检测 GPT-6 Astra…" },
    gpt61sol: { submit: "约 40–60 秒", loading: "正在检测 GPT-6.1 Sol…" },
    sonnet55: { submit: "约 40–60 秒", loading: "正在检测 Claude Sonnet 5.5…" },
    opus55: { submit: "约 40–60 秒", loading: "正在检测 Claude Opus 5.5…" },
    fable51: { submit: "约 40–60 秒", loading: "正在检测 Claude Fable 5.1…" },
    gemini4argon: { submit: "约 60–90 秒", loading: "正在检测 Gemini 4 Argon…" }
  };

  var VY2_FAM = {
    gpt6astra: { ch: "codex", client: "Codex", cost: "少量额度", model: "GPT-6 Astra", opusWarn: false },
    gpt61sol: { ch: "codex", client: "Codex", cost: "少量额度", model: "GPT-6.1 Sol", opusWarn: false },
    sonnet55: { ch: "cc", client: "Claude Code", cost: "少量额度", model: "Claude Sonnet 5.5", opusWarn: false },
    opus55: { ch: "cc", client: "Claude Code", cost: "少量额度", model: "Claude Opus 5.5", opusWarn: true },
    fable51: { ch: "cc", client: "Claude Code", cost: "少量额度", model: "Claude Fable 5.1", opusWarn: true },
    gemini4argon: { ch: null }
  };

  var VY_ICON = {
    pending: '<span style="display:inline-block;width:16px;text-align:center;color:#9aa5a0;">○</span>',
    running: '<span style="display:inline-block;width:16px;text-align:center;color:#4f8ef7;font-weight:700;">◐</span>',
    ok: '<span style="display:inline-block;width:16px;text-align:center;color:#0e7a53;font-weight:700;">✓</span>',
    bad: '<span style="display:inline-block;width:16px;text-align:center;color:#c0392b;font-weight:700;">✕</span>',
    mid: '<span style="display:inline-block;width:16px;text-align:center;color:#b8860b;font-weight:700;">!</span>',
    skp: '<span style="display:inline-block;width:16px;text-align:center;color:#9aa5a0;">–</span>'
  };

  function vyEl(id) { return document.getElementById(id); }

  /* --- tab 切换 --- */
  window.vySwitchTab = function (n) {
    function show(id, on, disp) {
      var el = vyEl(id);
      if (el) el.style.display = on ? (disp || "") : "none";
    }
    var one = n === 1;
    show("vy-tab1-pane", one, "grid");
    show("vy-tab1-aux", one);
    show("vy-tab1-below", one);
    show("vy-tab2-pane", n === 2);
    show("vy-tab2-below", n === 2);
    show("vy-tab3-pane", n === 3);
    show("vy-tab3-below", n === 3);
    show("vy-fam-block", n !== 3);
    if (n === 2) vy2ApplyFam();
    [1, 2, 3].forEach(function (i) {
      var b = vyEl("vy-tab-btn-" + i);
      if (!b) return;
      b.classList.toggle("active", i === n);
      b.setAttribute("aria-selected", i === n ? "true" : "false");
    });
  };

  window.vyGoTab2 = function () {
    window.vySwitchTab(2);
    var f = vyEl("vy-form");
    if (f && f.scrollIntoView) f.scrollIntoView({ behavior: "smooth" });
  };

  /* --- 「你希望这个站还能帮你做什么」 --- */
  window.vyWantToggle = function (ev) {
    if (ev) ev.preventDefault();
    var p = vyEl("vy-want-panel");
    if (!p) return false;
    var open = p.style.display === "none" || !p.style.display;
    p.style.display = open ? "block" : "none";
    if (open) {
      var d = vyEl("vy-want-desc");
      if (d) d.focus();
    }
    return false;
  };

  window.vyWantSend = function () {
    var d = vyEl("vy-want-desc");
    var c = vyEl("vy-want-contact");
    var msg = vyEl("vy-want-msg");
    var text = d ? String(d.value || "").trim() : "";
    if (!text) {
      if (msg) { msg.textContent = "先写一句你想要的吧。"; msg.style.color = "#c0392b"; }
      if (d) d.focus();
      return;
    }
    fetch(rootPrefix() + "api/mail", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "contact",
        fields: {
          name: "站点期望留言",
          url: location.href,
          contact: c ? String(c.value || "").trim() : "",
          description: text
        }
      })
    }).then(function (r) {
      if (!r.ok) throw new Error("bad");
      return r.json();
    }).then(function () {
      if (msg) { msg.textContent = "收到了，谢谢！"; msg.style.color = "#0e7a53"; }
      if (d) d.value = "";
      if (c) c.value = "";
    }).catch(function () {
      if (msg) {
        msg.textContent = "发送失败，请直接发邮件到 2201219073@qq.com";
        msg.style.color = "#c0392b";
      }
    });
  };

  /* --- 家系联动提示 --- */
  function vyApplyFam() {
    var checked = document.querySelector('input[name="family"]:checked');
    var key = checked ? checked.value : "sonnet55";
    var cfg = VY_FAM_HINT[key] || VY_FAM_HINT.sonnet55;
    var hint = vyEl("vy-submit-hint");
    if (hint) hint.textContent = cfg.submit;
    var lt = vyEl("vy-loading-text");
    if (lt) lt.textContent = cfg.loading;
  }

  /* --- 进度渲染 --- */
  function vyRenderPlan(plan) {
    var list = vyEl("vy-progress-steps");
    if (!list || !plan) return;
    list.innerHTML = "";
    plan.forEach(function (s) {
      var li = document.createElement("li");
      li.setAttribute("data-key", s.key);
      li.style.cssText = "display:flex;align-items:center;gap:8px;padding:3px 0;";
      li.innerHTML = (VY_ICON[s.status] || VY_ICON.pending) +
        '<span style="color:var(--text-2);">' +
        String(s.label).replace(/[&<>]/g, function (c) {
          return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c];
        }) + "</span>";
      list.appendChild(li);
    });
  }

  function vyUpdatePlan(plan) {
    var list = vyEl("vy-progress-steps");
    if (!list || !plan) return;
    plan.forEach(function (s) {
      var li = list.querySelector('li[data-key="' + s.key + '"]');
      if (!li) return;
      li.innerHTML = (VY_ICON[s.status] || VY_ICON.pending) +
        '<span style="color:var(--text-2);">' +
        String(s.label).replace(/[&<>]/g, function (c) {
          return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c];
        }) + "</span>";
    });
  }

  function vyCopyFallback(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-999px";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (err) {}
    ta.remove();
  }

  function vyCopyText(text, btn) {
    function flash() {
      if (!btn) return;
      var old = btn.innerHTML;
      btn.textContent = "已复制";
      window.setTimeout(function () { btn.innerHTML = old; }, 1400);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(flash).catch(function () {
        vyCopyFallback(text);
        flash();
      });
    } else {
      vyCopyFallback(text);
      flash();
    }
  }

  window.vyNativeShare = function (btn) {
    var row = btn && btn.closest ? btn.closest("[data-share-text]") : null;
    var text = row ? (row.getAttribute("data-share-text") || "") : "";
    var url = (row && row.getAttribute("data-share-url")) || location.href;
    var payload = text ? (text + "\n" + url) : url;
    if (navigator.share) {
      navigator.share({ title: "检测报告", text: text, url: url }).catch(function () {
        vyCopyText(payload, btn);
      });
      return;
    }
    vyCopyText(payload, btn);
  };

  window.vyCopyResult = function (btn) {
    var row = btn && btn.closest ? btn.closest("[data-share-text]") : null;
    var text = row ? (row.getAttribute("data-share-text") || "") : "";
    var url = (row && row.getAttribute("data-share-url")) || location.href;
    vyCopyText(text ? (text + "\n" + url) : url, btn);
  };

  function vyShowError(text) {
    var box = vyEl("vy-prev-result") || vyEl("vy-challenge");
    if (box) {
      box.style.display = "";
      box.innerHTML = '<div style="padding:14px 16px;border-radius:8px;' +
        'background:#fdecea;color:#a12a1c;font-size:.88rem;">' +
        String(text).replace(/[&<>]/g, function (c) {
          return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c];
        }) + "</div>";
      if (box.scrollIntoView) box.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      window.alert(text);
    }
  }

  /* --- 启动检测 + 轮询 --- */
  function vyStart() {
    var form = vyEl("vy-form");
    if (!form) return;

    var base = form.querySelector('[name="base_url"]');
    var key = form.querySelector('[name="api_key"]');
    var fam = form.querySelector('input[name="family"]:checked');
    var btn = form.querySelector('button[type="submit"]');

    if (!base || !String(base.value || "").trim()) {
      vyShowError("请填写 API 地址，例如 https://xxx.com/v1");
      if (base) base.focus();
      return;
    }
    if (!key || !String(key.value || "").trim()) {
      vyShowError("请填写 API Key");
      if (key) key.focus();
      return;
    }

    if (btn) { btn.disabled = true; btn.textContent = "检测中…"; }

    var prev = vyEl("vy-prev-result");
    if (prev) { prev.style.display = "none"; prev.innerHTML = ""; }

    var prog0 = vyEl("vy-progress");
    if (prog0) {
      prog0.style.display = "";
      var fill0 = vyEl("vy-progress-fill");
      var pct0 = vyEl("vy-progress-percent");
      if (fill0) fill0.style.width = "8%";
      if (pct0) pct0.textContent = "0%";
      var hint0 = vyEl("vy-progress-hint");
      if (hint0) hint0.textContent = "正在连接，请勿关闭页面…";
      var steps0 = vyEl("vy-progress-steps");
      if (steps0) steps0.innerHTML = "";
      try { prog0.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e0) {}
    }

    var fd = new URLSearchParams();
    fd.set("family", fam ? fam.value : "sonnet55");
    fd.set("base_url", String(base.value).trim());
    fd.set("api_key", String(key.value).trim());

    fetch("/verify-yourself/start", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: fd.toString()
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        if (!res.ok || res.d.error) {
          vyShowError(res.d.error || "启动失败");
          var hintFail = vyEl("vy-progress-hint");
          if (hintFail) hintFail.textContent = res.d.error || "启动失败";
          if (btn) { btn.disabled = false; btn.textContent = "开始检测 →"; }
          return;
        }
        vyRenderPlan(res.d.plan);
        var prog = vyEl("vy-progress");
        if (prog) prog.style.display = "";
        var col = vyEl("vy-progress-collapsible");
        if (col) col.style.display = "";
        var hint = vyEl("vy-progress-hint");
        if (hint) hint.textContent = "检测中，请勿关闭页面…";
        if (prog && prog.scrollIntoView) {
          try { prog.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) {}
        }
        vyPoll(res.d.job_id, btn);
      })
      .catch(function (e) {
        var netMsg = "网络错误：" + (e && e.message ? e.message : e);
        vyShowError(netMsg);
        var hintNet = vyEl("vy-progress-hint");
        if (hintNet) hintNet.textContent = netMsg;
        if (btn) { btn.disabled = false; btn.textContent = "开始检测 →"; }
      });
  }

  function vyPoll(jid, btn) {
    var errs = 0;

    function once() {
      fetch("/verify-yourself/progress/" + encodeURIComponent(jid),
            { cache: "no-store" })
        .then(function (r) {
          if (r.status === 404) throw new Error("job_not_found");
          return r.json();
        })
        .then(function (d) {
          errs = 0;
          if (d.plan) vyUpdatePlan(d.plan);
          if (typeof d.percent === "number") {
            var fill = vyEl("vy-progress-fill");
            var pct = vyEl("vy-progress-percent");
            if (fill) fill.style.width = d.percent + "%";
            if (pct) pct.textContent = d.percent + "%";
          }
          if (d.status === "done" || d.status === "error") {
            var prev = vyEl("vy-prev-result");
            if (d.status === "done" && d.result_html && prev) {
              prev.innerHTML = d.result_html;
              prev.style.display = "";
              if (prev.scrollIntoView) {
                try { prev.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {}
              }
            } else if (d.error) {
              vyShowError(d.error);
            }
            var hint = vyEl("vy-progress-hint");
            if (hint) {
              hint.textContent = d.status === "done"
                ? "检测完成，详细结果见下方。"
                : (d.error || "检测已结束。");
            }
            if (btn) { btn.disabled = false; btn.textContent = "重新检测 →"; }
            return;
          }
          window.setTimeout(once, 900);
        })
        .catch(function (e) {
          errs++;
          if (String(e.message).indexOf("job_not_found") >= 0) {
            vyShowError("这次检测中断了（任务已丢失），请重新发起。");
            if (btn) { btn.disabled = false; btn.textContent = "开始检测 →"; }
            return;
          }
          if (errs > 20) {
            vyShowError("查询进度失败次数过多，请重试。");
            if (btn) { btn.disabled = false; btn.textContent = "开始检测 →"; }
            return;
          }
          window.setTimeout(once, 1500);
        });
    }
    once();
  }

  function vy2ApplyFam() {
    var checked = document.querySelector('input[name="family"]:checked');
    var cfg = VY2_FAM[checked ? checked.value : "sonnet55"] || VY2_FAM.sonnet55;
    var start = vyEl("vy2-start-area");
    var note = vyEl("vy2-gemini-note");
    if (!start || !note) return;
    if (!cfg.ch) { start.style.display = "none"; note.style.display = ""; return; }
    start.style.display = "";
    note.style.display = "none";
    function setText(id, txt) {
      var el = vyEl(id);
      if (el) el.textContent = txt;
    }
    setText("vy2-cost-amount", cfg.cost);
    setText("vy2-cost-model", cfg.model);
    setText("vy2-client-name", cfg.client);
    var warn = vyEl("vy2-opus-warn");
    if (warn) warn.style.display = cfg.opusWarn ? "" : "none";
  }

  function vyEsc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function vyPostStart(path, fields) {
    var fd = new URLSearchParams();
    Object.keys(fields).forEach(function (k) { fd.set(k, fields[k]); });
    return fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: fd.toString()
    }).then(function (r) {
      return r.json().then(function (d) { return { ok: r.ok, d: d }; });
    });
  }

  var vyClocks = {};

  function vyFmtElapsed(ms) {
    var s = Math.max(0, Math.floor(ms / 1000));
    var m = Math.floor(s / 60);
    var r = s % 60;
    if (m > 0) return m + " 分 " + (r < 10 ? "0" : "") + r + " 秒";
    return r + " 秒";
  }

  function vyMountLive(id) {
    var box = vyEl(id);
    if (!box) return null;
    box.style.display = "";
    if (!box.querySelector(".vy-live")) {
      box.innerHTML =
        '<div class="vy-live">' +
          '<div class="vy-live-top">' +
            '<span class="vy-live-title">检测中…</span>' +
            '<span class="vy-live-time"></span>' +
            '<span class="vy-live-pct">0%</span>' +
          '</div>' +
          '<div class="vy-live-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">' +
            '<div class="vy-live-fill is-wait"></div>' +
          '</div>' +
          '<p class="vy-live-detail"></p>' +
          '<div class="vy-live-log"></div>' +
        '</div>';
    }
    return box;
  }

  function vyShownPct(clock, serverPct) {
    var pct = Math.max(0, Math.min(100, serverPct || 0));
    if (!clock) return pct;
    if (pct !== clock.serverPct) {
      clock.serverPct = pct;
      clock.pctAt = Date.now();
    }
    var next = pct < 30 ? 30 : pct < 60 ? 60 : pct < 90 ? 90 : 100;
    var room = Math.max(0, next - pct - 1);
    var extra = room * (1 - Math.exp(-(Date.now() - clock.pctAt) / 80000));
    return Math.min(99, Math.round(pct + extra));
  }

  function vyApplyPct(id) {
    var box = vyEl(id);
    var clock = vyClocks[id];
    if (!box || !clock || box.getAttribute("data-live") === "error") return;
    var server = parseInt(box.getAttribute("data-pct") || "0", 10) || 0;
    var shown = vyShownPct(clock, server);
    var fill = box.querySelector(".vy-live-fill");
    var pctEl = box.querySelector(".vy-live-pct");
    var track = box.querySelector(".vy-live-track");
    if (fill) {
      fill.style.width = shown + "%";
      fill.classList.toggle("is-wait", shown < 3);
    }
    if (pctEl) pctEl.textContent = shown + "%";
    if (track) track.setAttribute("aria-valuenow", String(shown));
  }

  function vyClockStart(id) {
    vyClockStop(id);
    var t0 = Date.now();
    vyClocks[id] = { t0: t0, serverPct: -1, pctAt: t0, handle: 0 };
    vyClocks[id].handle = window.setInterval(function () {
      var box = vyEl(id);
      if (!box) return;
      var time = box.querySelector(".vy-live-time");
      if (time && box.getAttribute("data-live") !== "error") {
        time.textContent = "已用时 " + vyFmtElapsed(Date.now() - t0);
      }
      vyApplyPct(id);
    }, 400);
  }

  function vyClockStop(id) {
    var c = vyClocks[id];
    if (c && c.handle) window.clearInterval(c.handle);
    delete vyClocks[id];
  }

  function vyLiveStart(id, opts) {
    opts = opts || {};
    var box = vyMountLive(id);
    if (!box) return;
    box.setAttribute("data-live", "run");
    box.setAttribute("data-pct", String(opts.pct || 2));
    var card = box.querySelector(".vy-live");
    if (card) card.classList.remove("is-error");
    var title = box.querySelector(".vy-live-title");
    if (title) title.textContent = opts.title || "检测中…";
    var detail = box.querySelector(".vy-live-detail");
    if (detail) detail.textContent = opts.detail || "";
    var log = box.querySelector(".vy-live-log");
    if (log) log.innerHTML = "";
    var time = box.querySelector(".vy-live-time");
    if (time) time.textContent = "已用时 0 秒";
    vyClockStart(id);
    vyApplyPct(id);
    if (opts.scroll && box.scrollIntoView) {
      try { box.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e1) {}
    }
  }

  function vyLiveUpdate(id, opts) {
    opts = opts || {};
    var box = vyMountLive(id);
    if (!box || box.getAttribute("data-live") === "error") return;
    box.setAttribute("data-live", "run");
    if (typeof opts.pct === "number") box.setAttribute("data-pct", String(opts.pct));
    var title = box.querySelector(".vy-live-title");
    if (title && opts.title) title.textContent = opts.title;
    var detail = box.querySelector(".vy-live-detail");
    if (detail && opts.detail) detail.textContent = opts.detail;
    var log = box.querySelector(".vy-live-log");
    if (log && opts.lines != null) log.innerHTML = opts.lines;
    vyApplyPct(id);
  }

  function vyLiveError(id, message, btn, restore, title) {
    vyClockStop(id);
    var box = vyMountLive(id);
    if (box) {
      box.setAttribute("data-live", "error");
      var card = box.querySelector(".vy-live");
      if (card) card.classList.add("is-error");
      var titleEl = box.querySelector(".vy-live-title");
      if (titleEl) titleEl.textContent = title || "检测没有跑起来";
      var detail = box.querySelector(".vy-live-detail");
      if (detail) detail.textContent = message || "检测中断";
      var pctEl = box.querySelector(".vy-live-pct");
      if (pctEl) pctEl.textContent = "";
      var fill = box.querySelector(".vy-live-fill");
      if (fill) {
        fill.classList.remove("is-wait");
        fill.style.width = "0%";
      }
      var log = box.querySelector(".vy-live-log");
      if (log) log.innerHTML = "";
      if (box.scrollIntoView) {
        try { box.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e2) {}
      }
    }
    if (btn) {
      btn.disabled = false;
      if (restore) restore();
    }
  }

  function vyLiveDone(id) {
    vyClockStop(id);
    var box = vyEl(id);
    if (box) {
      box.style.display = "none";
      box.removeAttribute("data-live");
    }
  }

  window.vy2Start = function () {
    var form = vyEl("vy-form");
    if (!form) return;
    var base = form.querySelector('[name="base_url"]');
    var key = form.querySelector('[name="api_key"]');
    var fam = form.querySelector('input[name="family"]:checked');
    var btn = vyEl("vy2-start");
    var baseUrl = base ? String(base.value || "").trim() : "";
    var apiKey = key ? String(key.value || "").trim() : "";
    function restore() {
      if (btn) btn.textContent = "开始检测 · 约 3~10 分钟";
    }
    if (!baseUrl || !apiKey) {
      vyLiveError("vy2-progress", "先在上方填好请求地址和 API Key。", null, null, "还不能开始");
      return;
    }
    if (btn) { btn.disabled = true; btn.textContent = "检测中…"; }
    var below = vyEl("vy-tab2-below");
    if (below) below.innerHTML = "";
    vyLiveStart("vy2-progress", {
      title: "正在连接…",
      pct: 2,
      detail: "会连着跑 11 轮，测扣费、缓存和速度。请勿关闭页面。",
      scroll: true
    });
    vyPostStart("/verify-yourself/billing/start", {
      base_url: baseUrl,
      api_key: apiKey,
      family: fam ? fam.value : "sonnet55"
    }).then(function (res) {
      if (!res.ok || res.d.error) {
        throw new Error(res.d.error || "启动失败");
      }
      var errs = 0;
      function tick() {
        fetch("/verify-yourself/billing/progress/" + encodeURIComponent(res.d.job_id), { cache: "no-store" })
          .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
          .then(function (pack) {
            if (!pack.ok) throw new Error((pack.d && pack.d.error) || "进度查询失败");
            var d = pack.d;
            errs = 0;
            if (d.status === "done" && d.result_html) {
              vyLiveDone("vy2-progress");
              if (below) {
                below.innerHTML = d.result_html;
                below.style.display = "";
                if (below.scrollIntoView) {
                  try { below.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e3) {}
                }
              }
              if (btn) { btn.disabled = false; restore(); }
              return;
            }
            if (d.status === "error") {
              vyLiveError("vy2-progress", d.error || "检测中断", btn, restore);
              return;
            }
            var done = d.rounds_done || 0;
            var total = d.rounds_total || 11;
            var pct = typeof d.percent === "number" ? d.percent : (total ? Math.round(done / total * 100) : 0);
            var lines = (d.log_lines || []).slice(-4).map(vyEsc).join("<br>");
            vyLiveUpdate("vy2-progress", {
              title: (d.started ? "检测中…第 " + done + "/" + total + " 轮" : "正在连接…"),
              pct: pct,
              detail: "连着跑 " + total + " 轮，测扣费、缓存和速度。请勿关闭页面。",
              lines: lines
            });
            window.setTimeout(tick, 1200);
          })
          .catch(function (e) {
            errs += 1;
            if (errs >= 4) {
              vyLiveError("vy2-progress", (e && e.message) ? e.message : "进度查询失败", btn, restore);
              return;
            }
            window.setTimeout(tick, 1500);
          });
      }
      tick();
    }).catch(function (e) {
      vyLiveError("vy2-progress", (e && e.message) ? e.message : String(e), btn, restore);
    });
  };

  window.vy3Start = function () {
    var form = vyEl("vy-form");
    if (!form) return;
    var base = form.querySelector('[name="base_url"]');
    var key = form.querySelector('[name="api_key"]');
    var model = document.querySelector('input[name="jz_model"]:checked');
    var effort = model ? document.querySelector('input[name="jz_effort_' + model.value + '"]:checked') : null;
    var btn = vyEl("vy3-start");
    var baseUrl = base ? String(base.value || "").trim() : "";
    var apiKey = key ? String(key.value || "").trim() : "";
    function restore() {
      window.vy3ApplyHint();
    }
    if (!baseUrl || !apiKey) {
      vyLiveError("vy3-progress", "先在上方填好请求地址和 API Key。", null, null, "还不能开始");
      return;
    }
    if (btn) { btn.disabled = true; btn.textContent = "检测中…"; }
    var below = vyEl("vy-tab3-below");
    if (below) below.innerHTML = "";
    vyLiveStart("vy3-progress", {
      title: "正在连接…",
      pct: 2,
      detail: "3 张一起画。高档位一张要几分钟，进度会停在这里，请勿关闭页面。",
      scroll: true
    });
    vyPostStart("/verify-yourself/jiangzhi/start", {
      base_url: baseUrl,
      api_key: apiKey,
      model: model ? model.value : "gpt-6-astra",
      effort: effort ? effort.value : "medium",
      family: "gpt6astra"
    }).then(function (res) {
      if (!res.ok || res.d.error) throw new Error(res.d.error || "启动失败");
      var errs = 0;
      function tick() {
        fetch("/verify-yourself/jiangzhi/progress/" + encodeURIComponent(res.d.job_id), { cache: "no-store" })
          .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
          .then(function (pack) {
            if (!pack.ok) throw new Error((pack.d && pack.d.error) || "进度查询失败");
            var d = pack.d;
            errs = 0;
            if (d.status === "done" && d.result_html) {
              vyLiveDone("vy3-progress");
              if (below) {
                below.innerHTML = d.result_html;
                below.style.display = "";
                if (below.scrollIntoView) {
                  try { below.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e4) {}
                }
              }
              if (btn) { btn.disabled = false; restore(); }
              return;
            }
            if (d.status === "error") {
              vyLiveError("vy3-progress", d.error || "检测中断", btn, restore);
              return;
            }
            var doneU = d.units_done || 0;
            var totalU = d.units_total || 3;
            var drawing = (d.log_lines || []).some(function (line) {
              return String(line).indexOf("开始画") >= 0;
            });
            var head = drawing
              ? ("画图中…已完成 " + doneU + "/" + totalU)
              : "正在连接…";
            var lines = (d.log_lines || []).slice(-3).map(vyEsc).join("<br>");
            vyLiveUpdate("vy3-progress", {
              title: head,
              pct: typeof d.percent === "number" ? d.percent : 0,
              detail: "3 张一起画。高档位一张要几分钟，请勿关闭页面。",
              lines: lines
            });
            window.setTimeout(tick, 1200);
          })
          .catch(function (e) {
            errs += 1;
            if (errs >= 4) {
              vyLiveError("vy3-progress", (e && e.message) ? e.message : "进度查询失败", btn, restore);
              return;
            }
            window.setTimeout(tick, 1500);
          });
      }
      tick();
    }).catch(function (e) {
      vyLiveError("vy3-progress", (e && e.message) ? e.message : String(e), btn, restore);
    });
  };

  window.vy3ApplyModel = function () {
    var m = document.querySelector('input[name="jz_model"]:checked');
    var blocks = document.querySelectorAll(".vy3-efforts");
    for (var i = 0; i < blocks.length; i++) {
      blocks[i].style.display = (m && blocks[i].getAttribute("data-model") === m.value) ? "flex" : "none";
    }
    window.vy3ApplyHint();
  };
  window.vy3ApplyHint = function () {
    var m = document.querySelector('input[name="jz_model"]:checked');
    var e = m ? document.querySelector('input[name="jz_effort_' + m.value + '"]:checked') : null;
    var b = vyEl("vy3-start");
    if (b && !b.disabled) {
      b.textContent = "开始检测 · " + ((e && e.getAttribute("data-mins")) || "约 4~8 分钟");
    }
    var c = vyEl("vy3-cost-line");
    if (c) {
      var cost = e && e.getAttribute("data-cost");
      c.textContent = cost ? ("；花你这把 key 约 " + cost + "（看你的分组倍率）") : "";
    }
  };

  function initVerify() {
    var form = vyEl("vy-form");
    if (!form) return;

    // 拦截原生提交
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      vyStart();
    });

    // 家系切换联动
    var radios = document.querySelectorAll('input[name="family"]');
    for (var i = 0; i < radios.length; i++) {
      radios[i].addEventListener("change", function () {
        vyApplyFam();
        vy2ApplyFam();
      });
    }
    vyApplyFam();
    vy2ApplyFam();

    // 进度面板折叠
    var toggle = vyEl("vy-progress-toggle");
    var steps = vyEl("vy-progress-steps");
    if (toggle && steps) {
      toggle.addEventListener("click", function () {
        var hidden = steps.style.display === "none";
        steps.style.display = hidden ? "" : "none";
      });
    }

    // 「你希望这个站还能帮你做什么」链接
    var wl = vyEl("vy-want-link");
    if (wl) {
      wl.addEventListener("click", function (e) {
        e.preventDefault();
        window.vyWantToggle(e);
      });
    }
  }

  /* ================= 初始化 ================= */
  function init() {
    insertBar();
    

    initNoticeBar();
    initBookmark();
    initNavDrop();
    initExpanders();
    initDetailTabs();
    initReportToggle();
    initReportForms();
    initCopyCode();
    initChannelTip();
    initApplyForm();
    initPlanFilter();
    initVerify();

    var forms = document.querySelectorAll("form[data-mail]");
    for (var i = 0; i < forms.length; i++) initMailForm(forms[i]);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
