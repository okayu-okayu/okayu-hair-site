(function () {
  "use strict";

  var DATA = (typeof window !== "undefined" && window.OKAYU_DATA) || {};
  var I18N = (typeof window !== "undefined" && window.OKAYU_I18N) || { ui: { ja: {} }, data: {} };
  var LANGS = ["ja", "en", "zh", "ko"];
  var currentLang = "ja";

  function t(key, vars) {
    var dict = (I18N.ui && I18N.ui[currentLang]) || {};
    var ja = (I18N.ui && I18N.ui.ja) || {};
    var s = dict[key] != null ? dict[key] : ja[key];
    if (s == null) return key;
    if (vars) {
      Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(String(vars[k])); });
    }
    return s;
  }

  function loc() {
    if (currentLang === "ja") return null;
    return (I18N.data && I18N.data[currentLang]) || null;
  }

  var WEEKDAYS_JA = ["日", "月", "火", "水", "木", "金", "土"];
  var WEEKDAYS_BY_LANG = {
    ja: WEEKDAYS_JA,
    en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    zh: ["日", "一", "二", "三", "四", "五", "六"],
    ko: ["일", "월", "화", "수", "목", "금", "토"]
  };
  var WEEKDAYS_FULL_BY_LANG = {
    ja: WEEKDAYS_JA,
    en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    zh: ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"],
    ko: ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"]
  };
  var MONTH_NAMES = {
    ja: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    zh: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
    ko: ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"]
  };
  var MONTH_SHORT_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function weekdays() { return WEEKDAYS_BY_LANG[currentLang] || WEEKDAYS_JA; }

  // ---------- Pure helpers (also used by verification) ----------

  function parseDate(iso) {
    var p = iso.split("-");
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }

  function toISO(date) {
    var m = String(date.getMonth() + 1).padStart(2, "0");
    var d = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + m + "-" + d;
  }

  function weekdayOf(iso) {
    return WEEKDAYS_JA[parseDate(iso).getDay()];
  }

  // Japanese format — used for the LINE message (always Japanese)
  function formatMD(iso) {
    var d = parseDate(iso);
    return (d.getMonth() + 1) + "/" + d.getDate() + "（" + WEEKDAYS_JA[d.getDay()] + "）";
  }

  function formatJapaneseDate(iso) {
    var d = parseDate(iso);
    return d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日";
  }

  // Localized display formats
  function formatDisplayDate(iso) {
    var d = parseDate(iso);
    if (currentLang === "en") return MONTH_NAMES.en[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear();
    if (currentLang === "ko") return d.getFullYear() + "년 " + (d.getMonth() + 1) + "월 " + d.getDate() + "일";
    return formatJapaneseDate(iso);
  }

  function formatMDDisplay(iso) {
    var d = parseDate(iso);
    var w = weekdays()[d.getDay()];
    if (currentLang === "en") return MONTH_SHORT_EN[d.getMonth()] + " " + d.getDate() + " (" + w + ") ";
    if (currentLang === "zh") return (d.getMonth() + 1) + "月" + d.getDate() + "日（" + w + "）";
    if (currentLang === "ko") return (d.getMonth() + 1) + "월 " + d.getDate() + "일 (" + w + ") ";
    return formatMD(iso);
  }

  function formatDayTitle(iso) {
    var d = parseDate(iso);
    if (currentLang === "en") return WEEKDAYS_FULL_BY_LANG.en[d.getDay()] + ", " + MONTH_NAMES.en[d.getMonth()] + " " + d.getDate();
    if (currentLang === "zh") return (d.getMonth() + 1) + "月" + d.getDate() + "日（" + WEEKDAYS_FULL_BY_LANG.zh[d.getDay()] + "）";
    if (currentLang === "ko") return (d.getMonth() + 1) + "월 " + d.getDate() + "일 (" + WEEKDAYS_FULL_BY_LANG.ko[d.getDay()] + ")";
    return (d.getMonth() + 1) + "月" + d.getDate() + "日（" + WEEKDAYS_JA[d.getDay()] + "）";
  }

  function slotByDate(iso) {
    var slots = DATA.slots || [];
    for (var i = 0; i < slots.length; i++) {
      if (slots[i].date === iso) return slots[i];
    }
    return null;
  }

  // 同じ日に記号の違う枠が複数ある場合（例: ◯9:00 と △10:00）も全部返す
  function slotsByDate(iso) {
    return (DATA.slots || []).filter(function (slot) { return slot.date === iso; });
  }

  // 定休日（第2・第4月曜日）の自動判定
  function isRegularClosed(iso) {
    var d = parseDate(iso);
    if (d.getDay() !== 1) return false;
    var nth = Math.ceil(d.getDate() / 7);
    return nth === 2 || nth === 4;
  }

  function isClosedDay(iso) {
    if ((DATA.openDates || []).indexOf(iso) !== -1) return false;
    if ((DATA.closedDates || []).indexOf(iso) !== -1) return true;
    return isRegularClosed(iso);
  }

  // 日付指定で選べない理由（選べる場合は null）— UI表示用に現在言語で返す
  function dateBlockReason(iso) {
    if (!iso) return t("dateBlockEmpty");
    if (iso < toISO(new Date())) return t("dateBlockPast");
    if ((DATA.newYearDates || []).indexOf(iso) !== -1) return t("dateBlockNewYear");
    if (isClosedDay(iso)) return t("dateBlockClosed");
    return null;
  }

  // Returns: { kind: "slot"|"consult"|"closed"|"newyear", entries, symbol, times, note, slotLabel }
  // entries はその日の全枠（記号違いの複数枠に対応）。symbol/times は先頭枠。
  function dayStatus(iso) {
    var entries = slotsByDate(iso);
    if (entries.length) {
      var slot = entries[0];
      return { kind: "slot", entries: entries, symbol: slot.symbol, times: slot.times, note: slot.note || "", slotLabel: slot.slotLabel || "" };
    }
    if ((DATA.newYearDates || []).indexOf(iso) !== -1) return { kind: "newyear", symbol: "", times: [] };
    if (isClosedDay(iso)) return { kind: "closed", symbol: "", times: [] };
    return { kind: "consult", symbol: "", times: [] };
  }

  function localizedSlotNote(iso) {
    var L = loc();
    if (L && L.slotNotes && L.slotNotes[iso]) return L.slotNotes[iso];
    var slot = slotByDate(iso);
    return slot ? { note: slot.note || "", slotLabel: slot.slotLabel || "" } : { note: "", slotLabel: "" };
  }

  function symbolLabel(symbol, slotLabel) {
    if (slotLabel) return slotLabel;
    if (symbol === "◎") return t("symbolBleach");
    if (symbol === "◯") return t("symbolOpen");
    if (symbol === "△") return t("symbolConsult");
    return "";
  }

  // All bookable slots expanded per time: [{ id, date, time, symbol, label }]
  function buildSlotOptions() {
    var out = [];
    (DATA.slots || []).forEach(function (slot) {
      var sn = localizedSlotNote(slot.date);
      slot.times.forEach(function (time) {
        out.push({
          id: slot.date + "T" + time,
          date: slot.date,
          time: time,
          symbol: slot.symbol,
          label: formatMDDisplay(slot.date) + time + " " + slot.symbol + " " + symbolLabel(slot.symbol, sn.slotLabel)
        });
      });
    });
    return out;
  }

  function slotOptionById(id) {
    var opts = buildSlotOptions();
    for (var i = 0; i < opts.length; i++) {
      if (opts[i].id === id) return opts[i];
    }
    return null;
  }

  function menuWithTreatment(label) {
    var menus = DATA.menus || [];
    for (var i = 0; i < menus.length; i++) {
      if (menus[i].label === label && menus[i].bleach) return label + "＋トリートメント";
    }
    return label;
  }

  var HISTORY_LABELS = {
    darkDye: "黒染め・暗いカラーの履歴",
    straight: "縮毛矯正・ストレート履歴",
    selfColor: "セルフカラー",
    uneven: "ムラ・色のばらつき",
    bleachCount: "過去のブリーチ回数"
  };

  // LINE送信文面は常に日本語（Okayuさん宛）
  // state: { name, furigana, phone, hopes: [{value, free} x4], menus: [label], historyChecks: {darkDye, straight, selfColor, uneven, bleachCount}, history, contact, remarks }
  function buildMessage(state) {
    var lines = [];
    lines.push("お名前：" + (state.name || ""));
    lines.push("フリガナ：" + (state.furigana || ""));
    lines.push("電話番号：" + (state.phone || ""));
    (state.hopes || []).forEach(function (hope, i) {
      var text = hopeText(hope);
      if (text) lines.push("第" + (i + 1) + "希望：" + text);
    });
    var menus = (state.menus || []).map(menuWithTreatment);
    lines.push("希望メニュー：" + (menus.length ? menus.join("、") : "未選択"));
    var checks = state.historyChecks || {};
    Object.keys(HISTORY_LABELS).forEach(function (key) {
      if (checks[key]) lines.push(HISTORY_LABELS[key] + "：" + checks[key]);
    });
    if (state.history) lines.push("髪の履歴：" + state.history);
    if (state.contact) lines.push("連絡先：" + state.contact);
    if (state.remarks) lines.push("備考・ご相談：" + state.remarks);
    lines.push("");
    lines.push("よろしくお願いします。");
    return lines.join("\n");
  }

  function hopeText(hope) {
    if (!hope) return "";
    if (hope.value === "datespec") {
      if (!hope.date) return "";
      if (!hope.time || hope.time === "consult") return formatMD(hope.date) + "時間は相談";
      return formatMD(hope.date) + hope.time;
    }
    if (hope.value && hope.value !== "other") {
      var opt = slotOptionById(hope.value);
      if (opt) return formatMD(opt.date) + opt.time;
      return "";
    }
    return (hope.free || "").trim();
  }

  // 重複判定キー（同じ日時かどうか）
  function hopeKey(hope) {
    if (!hope) return "";
    if (hope.value === "datespec") {
      if (!hope.date) return "";
      return hope.date + "T" + (hope.time || "consult");
    }
    if (hope.value && hope.value !== "other") return hope.value;
    return "";
  }

  // LINE送信URLの組み立て（設計は README.md 参照）
  function buildLineUrl(text, lineUrl) {
    var base = (lineUrl || "").trim();
    if (!base) return "";
    var enc = encodeURIComponent(text);
    if (base.indexOf("{text}") !== -1) return base.replace("{text}", enc);
    if (base.indexOf("oaMessage") !== -1) {
      if (base.slice(-1) === "?") return base + enc;
      if (base.slice(-1) === "/") return base + "?" + enc;
      return base + "/?" + enc;
    }
    return base + (base.indexOf("?") !== -1 ? "&" : "?") + "text=" + enc;
  }

  // ---------- Localized data getters ----------

  function menuDisplayLabel(index) {
    var L = loc();
    if (L && L.menus && L.menus[index]) return L.menus[index];
    return (DATA.menus || [])[index].label;
  }

  function localizedPrices() {
    var L = loc();
    return (DATA.prices || []).map(function (p, i) {
      var o = L && L.prices && L.prices[i];
      if (!o) return p;
      return { group: o.group || p.group, name: o.name || p.name, badge: o.badge != null ? o.badge : p.badge, detail: o.detail || p.detail, price: p.price, duration: o.duration != null ? o.duration : p.duration };
    });
  }

  function localizedGuide() {
    var g = DATA.bleachGuide;
    if (!g) return null;
    var L = loc();
    if (!L || !L.bleachGuide) return g;
    var lg = L.bleachGuide;
    return {
      intro: lg.intro || g.intro,
      rows: (g.rows || []).map(function (r, i) { return (lg.rows && lg.rows[i]) || r; }),
      notes: lg.notes || g.notes,
      experimentLinks: (g.experimentLinks || []).map(function (l, i) {
        return { label: (lg.experimentLabels && lg.experimentLabels[i]) || l.label, url: l.url };
      })
    };
  }

  function localizedBA() {
    var ba = DATA.beforeAfter;
    if (!ba) return null;
    var L = loc();
    if (!L || !L.beforeAfter) return ba;
    var lb = L.beforeAfter;
    return {
      intro: lb.intro || ba.intro,
      sliders: (ba.sliders || []).map(function (sl, i) {
        var ls = (lb.sliders && lb.sliders[i]) || {};
        return { before: sl.before, after: sl.after, url: sl.url, label: ls.label || sl.label, note: ls.note || sl.note };
      }),
      reels: (ba.reels || []).map(function (r, i) {
        return { title: (lb.reels && lb.reels[i]) || r.title, note: (lb.reelNotes && lb.reelNotes[i]) || r.note, img: r.img, url: r.url };
      })
    };
  }

  function localizedFaqs() {
    var L = loc();
    return (DATA.faqs || []).map(function (f, i) { return (L && L.faqs && L.faqs[i]) || f; });
  }

  function localizedAccess() {
    var a = DATA.access || {};
    var L = loc();
    if (!L || !L.access) return a;
    var la = L.access;
    return {
      shopName: la.shopName || a.shopName,
      address: a.address,
      route: la.route || a.route,
      hours: a.hours,
      hoursNote: la.hoursNote || a.hoursNote,
      closed: la.closed || a.closed,
      mapEmbedUrl: a.mapEmbedUrl,
      directions: la.directions || a.directions,
      cancelPolicy: la.cancelPolicy || a.cancelPolicy,
      cancelPolicyFull: la.cancelPolicyFull || a.cancelPolicyFull,
      notes: la.notes || a.notes
    };
  }

  function localizedFlowSteps() {
    var L = loc();
    return (DATA.flowSteps || []).map(function (s, i) { return (L && L.flowSteps && L.flowSteps[i]) || s; });
  }

  function localizedDurations() {
    var L = loc();
    return (DATA.durations || []).map(function (d, i) { return (L && L.durations && L.durations[i]) || d; });
  }

  function familyLabel(jaFamily) {
    var L = loc();
    if (!L || !L.photoFamilies) return jaFamily;
    var idx = (DATA.photoFamilies || []).indexOf(jaFamily);
    return idx !== -1 && L.photoFamilies[idx] ? L.photoFamilies[idx] : jaFamily;
  }

  function localizedPhoto(photo, index) {
    var L = loc();
    var o = L && L.photos && L.photos[index];
    if (!o) return photo;
    return { src: photo.src, url: photo.url, family: photo.family, caption: o.caption || photo.caption, alt: o.alt || photo.alt, fade: o.fade || photo.fade };
  }

  // ---------- DOM rendering ----------

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  var todayISO = toISO(new Date());
  var selectedDate = null;
  var currentMonthIndex = 0;
  var currentPhotoFamily = null;

  function initTabs() {
    var tabs = document.querySelectorAll(".tab");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () { switchTab(tab.dataset.tab); });
    });
    document.querySelectorAll("[data-goto]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchTab(btn.dataset.goto);
        document.getElementById("form-card").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function switchTab(name) {
    document.querySelectorAll(".tab").forEach(function (t) {
      t.classList.toggle("is-active", t.dataset.tab === name);
    });
    ["availability", "styles", "price", "access", "flow"].forEach(function (n) {
      document.getElementById("panel-" + n).hidden = n !== name;
    });
    var heroEl = document.querySelector(".hero");
    var heroRestEl = document.querySelector(".hero-rest");
    if (heroEl) heroEl.hidden = name !== "availability";
    if (heroRestEl) heroRestEl.hidden = name !== "availability";
    window.scrollTo(0, 0);
  }

  function renderCalendar() {
    var container = document.getElementById("calendar");
    var months = DATA.months || [];
    container.innerHTML = "";
    if (!months.length) return;
    if (currentMonthIndex < 0) currentMonthIndex = 0;
    if (currentMonthIndex > months.length - 1) currentMonthIndex = months.length - 1;
    var ym = months[currentMonthIndex];

    var nav = el("div", "cal-nav");
    var prevBtn = el("button", "cal-nav-btn", "◀ PREV");
    prevBtn.type = "button";
    prevBtn.id = "cal-prev";
    prevBtn.setAttribute("aria-label", t("calPrevAria"));
    prevBtn.disabled = currentMonthIndex === 0;
    prevBtn.addEventListener("click", function () { setCalendarMonth(currentMonthIndex - 1); });
    var names = MONTH_NAMES[currentLang] || MONTH_NAMES.ja;
    var title = el("p", "month-title", currentLang === "ja" || currentLang === "en" ? names[ym.month - 1] + " " + ym.year : ym.year + " " + names[ym.month - 1]);
    title.id = "cal-month-title";
    var sub = currentLang === "en" ? MONTH_SHORT_EN[ym.month - 1] + " " + ym.year : ym.year + (currentLang === "ko" ? "년 " : "年") + ym.month + (currentLang === "ko" ? "월" : "月");
    title.appendChild(el("small", "", sub));
    var nextBtn = el("button", "cal-nav-btn", "NEXT ▶");
    nextBtn.type = "button";
    nextBtn.id = "cal-next";
    nextBtn.setAttribute("aria-label", t("calNextAria"));
    nextBtn.disabled = currentMonthIndex === months.length - 1;
    nextBtn.addEventListener("click", function () { setCalendarMonth(currentMonthIndex + 1); });
    nav.appendChild(prevBtn);
    nav.appendChild(title);
    nav.appendChild(nextBtn);
    container.appendChild(nav);

    var wrap = el("div", "month");
    var grid = el("div", "cal-grid");
    weekdays().forEach(function (w, i) {
      var head = el("div", "cal-head" + (i === 0 ? " sun" : i === 6 ? " sat" : ""), w);
      grid.appendChild(head);
    });
    var first = new Date(ym.year, ym.month - 1, 1);
    var daysInMonth = new Date(ym.year, ym.month, 0).getDate();
    for (var blank = 0; blank < first.getDay(); blank++) {
      grid.appendChild(el("div", "day is-empty"));
    }
    for (var d = 1; d <= daysInMonth; d++) {
      var iso = toISO(new Date(ym.year, ym.month - 1, d));
      grid.appendChild(buildDayCell(iso, d));
    }
    wrap.appendChild(grid);
    container.appendChild(wrap);
  }

  function setCalendarMonth(index) {
    var months = DATA.months || [];
    if (index < 0 || index > months.length - 1) return;
    currentMonthIndex = index;
    renderCalendar();
  }

  function getCalendarMonthIndex() {
    return currentMonthIndex;
  }

  function buildDayCell(iso, dayNum) {
    var status = dayStatus(iso);
    var btn = el("button", "day");
    btn.type = "button";
    btn.dataset.date = iso;
    btn.setAttribute("aria-label", formatMDDisplay(iso));
    if (status.kind === "slot") {
      var syms = status.entries.map(function (e) { return e.symbol; });
      btn.classList.add(syms.indexOf("◎") !== -1 ? "st-bleach" : syms.indexOf("◯") !== -1 ? "st-open" : "st-consult");
    } else if (status.kind === "closed") {
      btn.classList.add("st-closed");
    } else if (status.kind === "newyear") {
      btn.classList.add("st-newyear");
    } else {
      btn.classList.add("st-consultable");
    }
    if (iso < todayISO) btn.classList.add("is-past");
    if (iso === selectedDate) btn.classList.add("is-selected");

    btn.appendChild(el("span", "dnum", String(dayNum)));
    if (iso < todayISO) {
      btn.appendChild(el("span", "dlabel dlabel-past", "―"));
    } else if (status.kind === "slot") {
      // 記号＋時間を枠ごとに表示（例: ◯9:00 / △10:00）
      status.entries.forEach(function (entry) {
        entry.times.forEach(function (time) {
          btn.appendChild(el("span", "dslot dslot-" + (entry.symbol === "◎" ? "bleach" : entry.symbol === "◯" ? "open" : "consult"), entry.symbol + time));
        });
      });
    } else if (status.kind === "closed") {
      btn.appendChild(el("span", "dlabel", t("closedLabel")));
    } else if (status.kind === "newyear") {
      btn.appendChild(el("span", "dlabel", t("newYearLabel")));
    } else {
      btn.appendChild(el("span", "dlabel dlabel-none", "―"));
    }
    if (iso === todayISO) btn.appendChild(el("span", "today-pill", t("todayLabel")));

    btn.addEventListener("click", function () { selectDay(iso); });
    return btn;
  }

  function selectDay(iso) {
    selectedDate = iso;
    document.querySelectorAll(".day").forEach(function (c) {
      c.classList.toggle("is-selected", c.dataset.date === iso);
    });
    renderDayDetail(iso);
  }

  function renderDayDetail(iso) {
    var box = document.getElementById("day-detail");
    box.innerHTML = "";
    var title = el("p", "day-detail-title", formatDayTitle(iso));
    if (iso === todayISO) title.appendChild(el("span", "today-pill", t("todayLabel")));
    box.appendChild(title);

    if (iso < todayISO) {
      box.appendChild(el("p", "", t("dayPastTitle")));
      box.appendChild(el("p", "note", t("dayPastNote")));
      chunkPhrases(box);
      return;
    }

    var status = dayStatus(iso);
    if (status.kind === "slot") {
      var bleachCount = 0;
      status.entries.forEach(function (e) { if (e.symbol === "◎") bleachCount += e.times.length; });
      if (bleachCount > 1) {
        title.appendChild(el("span", "slot-count-badge", t("bleachSlotsBadge", { n: bleachCount })));
      }
      var sn = localizedSlotNote(iso);
      if (sn.note) box.appendChild(el("p", "slot-special", sn.note));
      status.entries.forEach(function (entry) {
        entry.times.forEach(function (time) {
          var row = el("div", "slot-row");
          var desc = el("p", "");
          var head = el("span", "slot-time", entry.symbol + " " + time);
          desc.appendChild(head);
          desc.appendChild(document.createElement("br"));
          if (entry.symbol === "◎") {
            desc.appendChild(document.createTextNode(t("slotBleachDesc")));
          } else if (entry.symbol === "◯") {
            desc.appendChild(document.createTextNode(t("slotOpenDesc")));
          } else {
            desc.appendChild(document.createTextNode(t("slotConsultDesc")));
          }
          row.appendChild(desc);
          var btn = el("button", "btn btn-primary btn-small", t("slotBtn"));
          btn.type = "button";
          btn.addEventListener("click", function () {
            setFirstHope(iso + "T" + time);
          });
          row.appendChild(btn);
          box.appendChild(row);
        });
      });
    } else if (status.kind === "closed") {
      box.appendChild(el("p", "", t("closedTitle")));
      box.appendChild(el("p", "note", t("closedNote")));
    } else if (status.kind === "newyear") {
      box.appendChild(el("p", "", t("newYearTitle")));
      box.appendChild(el("p", "note", t("newYearNote")));
    } else {
      box.appendChild(el("p", "", t("consultTitle")));
      box.appendChild(el("p", "note", t("consultNote")));
      var consultBtn = el("button", "btn btn-primary btn-small", t("consultBtn"));
      consultBtn.type = "button";
      consultBtn.addEventListener("click", function () {
        setFirstHopeDate(iso);
      });
      box.appendChild(consultBtn);
    }
    chunkPhrases(box);
  }

  function gotoFirstHope() {
    var field = document.getElementById("hope-1").closest(".field");
    field.scrollIntoView({ behavior: "smooth", block: "start" });
    field.classList.remove("is-just-set");
    void field.offsetWidth;
    field.classList.add("is-just-set");
  }

  function setFirstHope(slotId) {
    var select = document.querySelector('.hope-select[data-index="0"]');
    select.value = slotId;
    refreshHopeOptions();
    gotoFirstHope();
  }

  function setFirstHopeDate(iso) {
    var select = document.querySelector('.hope-select[data-index="0"]');
    select.value = "datespec";
    document.querySelector('.hope-date[data-index="0"]').value = iso;
    document.querySelector('.hope-time[data-index="0"]').value = "consult";
    refreshHopeOptions();
    gotoFirstHope();
  }

  // ---------- Form ----------

  function buildHopeOptions(select, ownValue, takenKeys) {
    var idx = Number(select.dataset.index);
    select.innerHTML = "";
    var empty = el("option", "", idx === 0 ? t("chooseEmpty") : t("chooseNone"));
    empty.value = "";
    select.appendChild(empty);
    buildSlotOptions().forEach(function (opt) {
      var o = el("option", "", opt.label);
      o.value = opt.id;
      if (takenKeys.indexOf(opt.id) !== -1 && opt.id !== ownValue) {
        o.disabled = true;
        o.textContent = opt.label + t("selectedSuffix");
      }
      select.appendChild(o);
    });
    var spec = el("option", "", t("datespecOption"));
    spec.value = "datespec";
    select.appendChild(spec);
    var other = el("option", "", t("otherOption"));
    other.value = "other";
    select.appendChild(other);
    select.value = ownValue || "";
  }

  function readHopesFromDom() {
    var hopes = [];
    for (var i = 0; i < 4; i++) {
      hopes.push({
        value: document.querySelector('.hope-select[data-index="' + i + '"]').value,
        date: document.querySelector('.hope-date[data-index="' + i + '"]').value,
        time: document.querySelector('.hope-time[data-index="' + i + '"]').value,
        free: document.querySelector('.hope-free[data-index="' + i + '"]').value
      });
    }
    return hopes;
  }

  function refreshHopeOptions() {
    var selects = Array.prototype.slice.call(document.querySelectorAll(".hope-select"));
    var hopes = readHopesFromDom();
    var keys = hopes.map(hopeKey);
    selects.forEach(function (select, i) {
      var taken = keys.filter(function (k, j) { return j !== i && k; });
      buildHopeOptions(select, hopes[i].value, taken);
      var specBox = document.querySelector('.hope-date-spec[data-index="' + i + '"]');
      specBox.hidden = hopes[i].value !== "datespec";
      var err = document.querySelector('.hope-date-error[data-index="' + i + '"]');
      if (hopes[i].value === "datespec" && hopes[i].date) {
        var reason = dateBlockReason(hopes[i].date);
        if (!reason && keys.indexOf(keys[i]) !== i && keys[i]) {
          reason = t("duplicateError");
        }
        err.textContent = reason || "";
        err.hidden = !reason;
      } else {
        err.textContent = "";
        err.hidden = true;
      }
    });
    var summary = document.getElementById("hope-set-summary");
    if (summary) {
      var h0 = hopes[0];
      if (h0 && h0.value && h0.value !== "datespec" && h0.value !== "other") {
        var parts = h0.value.split("T");
        summary.textContent = t("hopeSetSlot", { day: formatDayTitle(parts[0]), time: parts[1] || "" });
        summary.hidden = false;
      } else if (h0 && h0.value === "datespec" && h0.date) {
        summary.textContent = t("hopeSetDate", { day: formatDayTitle(h0.date) });
        summary.hidden = false;
      } else {
        summary.textContent = "";
        summary.hidden = true;
      }
      if (!summary.hidden) chunkElement(summary);
    }
  }

  function buildHopeTimeOptions() {
    document.querySelectorAll(".hope-time").forEach(function (select) {
      var current = select.value || "consult";
      select.innerHTML = "";
      var consult = el("option", "", t("consultTimeOption"));
      consult.value = "consult";
      select.appendChild(consult);
      for (var h = 10; h <= 19; h++) {
        var tt = String(h).padStart(2, "0") + ":00";
        var o = el("option", "", tt + "〜");
        o.value = tt;
        select.appendChild(o);
      }
      select.value = current;
      if (select.value !== current) select.value = "consult";
    });
  }

  function initHopeDateInputs() {
    var months = DATA.months || [];
    var maxISO = "";
    if (months.length) {
      var last = months[months.length - 1];
      maxISO = toISO(new Date(last.year, last.month, 0));
    }
    document.querySelectorAll(".hope-date").forEach(function (input) {
      input.min = todayISO;
      if (maxISO) input.max = maxISO;
      input.addEventListener("change", refreshHopeOptions);
    });
    buildHopeTimeOptions();
    document.querySelectorAll(".hope-time").forEach(function (select) {
      select.addEventListener("change", refreshHopeOptions);
    });
  }

  function buildMenuPills() {
    var pills = document.getElementById("menu-pills");
    var checked = {};
    pills.querySelectorAll(".menu-check:checked").forEach(function (c) { checked[c.value] = true; });
    pills.innerHTML = "";
    (DATA.menus || []).forEach(function (menu, i) {
      var label = el("label", "menu-pill");
      var input = document.createElement("input");
      input.type = "checkbox";
      input.value = menu.label; // value stays Japanese for the LINE message
      input.className = "menu-check";
      if (checked[menu.label]) input.checked = true;
      label.appendChild(input);
      label.appendChild(document.createTextNode(menuDisplayLabel(i)));
      pills.appendChild(label);
    });
  }

  function initForm() {
    initHopeDateInputs();
    refreshHopeOptions();
    document.querySelectorAll(".hope-select").forEach(function (select) {
      select.addEventListener("change", refreshHopeOptions);
    });
    buildMenuPills();
    document.getElementById("request-form").addEventListener("submit", onSubmit);
    document.getElementById("copy-btn").addEventListener("click", function () {
      copyText(document.getElementById("generated-text").value, true);
    });
  }

  function collectState() {
    var hopes = readHopesFromDom();
    var menus = [];
    document.querySelectorAll(".menu-check:checked").forEach(function (c) { menus.push(c.value); });
    var historyChecks = {};
    Object.keys(HISTORY_LABELS).forEach(function (key) {
      var checked = document.querySelector('input[name="hist-' + key + '"]:checked');
      if (checked) historyChecks[key] = checked.value;
    });
    return {
      name: document.getElementById("f-name").value.trim(),
      furigana: document.getElementById("f-furigana").value.trim(),
      phone: document.getElementById("f-phone").value.trim(),
      hopes: hopes,
      menus: menus,
      historyChecks: historyChecks,
      history: document.getElementById("f-history").value.trim(),
      contact: document.getElementById("f-contact").value.trim(),
      remarks: document.getElementById("f-remarks").value.trim()
    };
  }

  function updateGeneratedLead() {
    var area = document.getElementById("generated");
    if (area.hidden) return;
    var text = document.getElementById("generated-text").value;
    var lineUrl = (DATA.config || {}).lineUrl || "";
    var lineBtn = document.getElementById("line-send");
    var copyBtn = document.getElementById("copy-btn");
    var lead = document.getElementById("generated-lead");
    var copyNote = document.getElementById("copy-note");
    if (lineUrl.trim()) {
      lineBtn.href = buildLineUrl(text, lineUrl);
      lineBtn.hidden = false;
      copyBtn.className = "btn btn-outline btn-large";
      lead.textContent = t("generatedLeadLine");
      copyNote.hidden = false;
    } else {
      lineBtn.hidden = true;
      copyBtn.className = "btn btn-primary btn-large";
      lead.textContent = t("generatedLeadCopy");
      copyNote.hidden = true;
    }
  }

  function onSubmit(e) {
    e.preventDefault();
    var state = collectState();
    var error = document.getElementById("form-error");
    if (!state.name) {
      error.textContent = t("errName");
      error.hidden = false;
      document.getElementById("f-name").focus();
      return;
    }
    if (!hopeText(state.hopes[0])) {
      error.textContent = t("errHope1");
      error.hidden = false;
      document.querySelector('.hope-select[data-index="0"]').focus();
      return;
    }
    for (var hi = 0; hi < state.hopes.length; hi++) {
      var hope = state.hopes[hi];
      if (hope.value === "datespec") {
        var reason = dateBlockReason(hope.date);
        if (reason) {
          error.textContent = t("errHopePrefix", { n: hi + 1, reason: reason });
          error.hidden = false;
          document.querySelector('.hope-date[data-index="' + hi + '"]').focus();
          return;
        }
      }
    }
    var seenKeys = {};
    for (var ki = 0; ki < state.hopes.length; ki++) {
      var key = hopeKey(state.hopes[ki]);
      if (key && seenKeys[key]) {
        error.textContent = t("errDuplicate", { n: ki + 1 });
        error.hidden = false;
        document.querySelector('.hope-select[data-index="' + ki + '"]').focus();
        return;
      }
      if (key) seenKeys[key] = true;
    }
    error.hidden = true;

    var text = buildMessage(state);
    var area = document.getElementById("generated");
    document.getElementById("generated-text").value = text;
    area.hidden = false;
    updateGeneratedLead();
    copyText(text, false);
    area.scrollIntoView({ behavior: "smooth" });
  }

  function copyText(text, manual) {
    var status = document.getElementById("copy-status");
    function done(ok) {
      status.textContent = ok
        ? (manual ? t("copyDoneManual") : t("copyDoneAuto"))
        : t("copyFail");
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallback(); });
    } else {
      fallback();
    }
    function fallback() {
      var ta = document.getElementById("generated-text");
      ta.focus();
      ta.select();
      try { done(document.execCommand("copy")); } catch (err) { done(false); }
    }
  }

  // ---------- Other sections ----------

  function renderFaq() {
    var list = document.getElementById("faq-list");
    var openIdx = {};
    list.querySelectorAll(".faq-item").forEach(function (item, i) {
      var a = item.querySelector(".faq-a");
      if (a && !a.hidden) openIdx[i] = true;
    });
    list.innerHTML = "";
    localizedFaqs().forEach(function (faq, idx) {
      var item = el("div", "faq-item");
      var btn = el("button", "faq-q");
      btn.type = "button";
      var isOpen = !!openIdx[idx];
      btn.setAttribute("aria-expanded", String(isOpen));
      btn.appendChild(el("span", "", faq.q));
      var symbol = el("span", "faq-symbol", isOpen ? "−" : "＋");
      btn.appendChild(symbol);
      var answer = el("div", "faq-a");
      answer.hidden = !isOpen;
      answer.appendChild(el("p", "", faq.a));
      btn.addEventListener("click", function () {
        var open = answer.hidden;
        answer.hidden = !open;
        symbol.textContent = open ? "−" : "＋";
        btn.setAttribute("aria-expanded", String(open));
      });
      item.appendChild(btn);
      item.appendChild(answer);
      list.appendChild(item);
    });
  }

  function renderPrices() {
    var list = document.getElementById("price-list");
    list.innerHTML = "";
    var lastGroup = null;
    localizedPrices().forEach(function (p) {
      if (p.group && p.group !== lastGroup) {
        lastGroup = p.group;
        list.appendChild(el("h3", "price-group-title", p.group));
      }
      var item = el("div", "price-item");
      var head = el("div", "price-head");
      head.appendChild(el("span", "price-name", p.name));
      if (p.badge) head.appendChild(el("span", "price-badge", p.badge));
      item.appendChild(head);
      item.appendChild(el("p", "price-detail", p.detail));
      var meta = el("div", "price-meta");
      meta.appendChild(el("span", "price-amount", p.price));
      if (p.duration) meta.appendChild(el("span", "price-duration", p.duration));
      item.appendChild(meta);
      list.appendChild(item);
    });
    var notes = document.getElementById("price-notes");
    notes.innerHTML = "";
    var L = loc();
    var priceNotes = (L && L.priceNotes) || DATA.priceNotes || [];
    priceNotes.forEach(function (n, i) { notes.appendChild(el("p", i === priceNotes.length - 1 ? "note payment-note" : "note", n)); });
  }

  function renderAccess() {
    var a = localizedAccess();
    var body = document.getElementById("access-body");
    body.innerHTML = "";
    var shop = el("div", "access-block");
    shop.appendChild(el("h3", "", a.shopName));
    shop.appendChild(el("p", "", a.address));
    shop.appendChild(el("p", "", a.route));
    var maps = el("a", "btn btn-outline", t("mapsBtn"));
    maps.href = (DATA.config || {}).mapsUrl || "#";
    maps.target = "_blank";
    maps.rel = "noopener";
    shop.appendChild(maps);
    body.appendChild(shop);

    var hours = el("div", "access-block");
    hours.appendChild(el("h3", "", t("accessHoursTitle")));
    hours.appendChild(el("p", "", a.hours));
    hours.appendChild(el("p", "note", a.hoursNote));
    body.appendChild(hours);

    var closed = el("div", "access-block");
    closed.appendChild(el("h3", "", t("accessClosedTitle")));
    closed.appendChild(el("p", "", a.closed));
    body.appendChild(closed);

    if (a.mapEmbedUrl) {
      var mapBlock = el("div", "access-block");
      mapBlock.appendChild(el("h3", "", t("accessMapTitle")));
      var frame = document.createElement("iframe");
      frame.src = a.mapEmbedUrl;
      frame.className = "map-frame";
      frame.loading = "lazy";
      frame.title = t("mapFrameTitle");
      frame.setAttribute("referrerpolicy", "no-referrer-when-downgrade");
      mapBlock.appendChild(frame);
      (a.directions || []).forEach(function (d) { mapBlock.appendChild(el("p", "", d)); });
      body.appendChild(mapBlock);
    }

    var policyLink = el("div", "access-block policy-link-block");
    policyLink.appendChild(el("h3", "", t("accessCancelTitle")));
    policyLink.appendChild(el("p", "policy-text", t("policyLinkNote")));
    var policyBtn = el("a", "policy-link-btn", t("policyLinkText"));
    policyBtn.href = "cancel.html";
    policyLink.appendChild(policyBtn);
    body.appendChild(policyLink);

    (a.notes || []).forEach(function (n) { body.appendChild(el("p", "note", n)); });

    var cfg = DATA.config || {};
    var lineBtn = document.getElementById("access-line");
    var addUrl = (cfg.lineAddUrl || cfg.lineUrl || "").trim();
    if (addUrl) {
      lineBtn.href = addUrl;
      lineBtn.textContent = t("accessLineBtn");
    } else {
      lineBtn.removeAttribute("href");
      lineBtn.classList.add("is-disabled");
      lineBtn.textContent = t("linePending");
    }
    var ig = document.getElementById("access-instagram");
    ig.href = cfg.instagramUrl || "#";
    ig.textContent = "Instagram " + (cfg.instagramId || "");
    document.getElementById("footer-instagram").href = cfg.instagramUrl || "#";
  }

  function renderFlow() {
    var list = document.getElementById("flow-steps");
    list.innerHTML = "";
    localizedFlowSteps().forEach(function (step, i) {
      var li = el("li", "");
      li.appendChild(el("p", "step-label", "/ " + String(i + 1).padStart(2, "0")));
      li.appendChild(el("p", "step-title", step.title));
      li.appendChild(el("p", "", step.body));
      list.appendChild(li);
    });
    var dl = document.getElementById("durations");
    dl.innerHTML = "";
    localizedDurations().forEach(function (d) {
      var row = el("div", "row");
      row.appendChild(el("dt", "", d.name));
      row.appendChild(el("dd", "", d.time));
      dl.appendChild(row);
    });
  }

  function buildPhotoFigure(photo) {
    var fig = el("figure", "");
    var img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.alt || "";
    img.loading = "lazy";
    if (photo.url) {
      var link = el("a", "photo-link");
      link.href = photo.url;
      link.target = "_blank";
      link.rel = "noopener";
      link.setAttribute("aria-label", t("photoAria", { caption: photo.caption || photo.alt || "" }));
      link.appendChild(img);
      fig.appendChild(link);
    } else {
      fig.appendChild(img);
    }
    if (photo.caption) {
      var cap = el("figcaption", "");
      var capText = el("span", "photo-caption-text");
      // 長い名前は1行に収まらないので、切れ目のいい所でだけ改行する
      var caption = photo.caption;
      var breakAt = -1;
      if (caption.length > 12) {
        if (caption.indexOf("（") > 0) breakAt = caption.indexOf("（");
        else if (caption.indexOf("から") > 0) breakAt = caption.indexOf("から") + 2;
        else if (caption.indexOf("×") > 0) breakAt = caption.indexOf("×") + 1;
      }
      if (breakAt > 0) {
        capText.appendChild(document.createTextNode(caption.slice(0, breakAt)));
        capText.appendChild(document.createElement("br"));
        capText.appendChild(document.createTextNode(caption.slice(breakAt)));
      } else {
        capText.textContent = caption;
      }
      cap.appendChild(capText);
      fig.appendChild(cap);
    }
    if (photo.fade) {
      var fade = el("p", "photo-fade");
      fade.appendChild(el("span", "photo-fade-label", "【" + t("fadeLabel") + "】"));
      fade.appendChild(el("span", "photo-fade-text", photo.fade));
      fig.appendChild(fade);
    }
    return fig;
  }

  function renderPhotos() {
    var photos = DATA.photos || [];
    if (!photos.length) return;
    var section = document.getElementById("photos-section");
    var wrap = document.getElementById("photo-groups");
    wrap.innerHTML = "";
    var families = DATA.photoFamilies || [];
    var grouped = {};
    var others = [];
    photos.forEach(function (photo, idx) {
      var lp = localizedPhoto(photo, idx);
      if (photo.family && families.indexOf(photo.family) !== -1) {
        (grouped[photo.family] = grouped[photo.family] || []).push(lp);
      } else {
        others.push(lp);
      }
    });
    if (!currentPhotoFamily || families.indexOf(currentPhotoFamily) === -1) {
      currentPhotoFamily = families[0];
    }
    var tabBar = el("div", "photo-tabs");
    tabBar.setAttribute("role", "tablist");
    var groups = [];
    families.forEach(function (family) {
      var list = grouped[family];
      if (!list || !list.length) return;
      var isActive = family === currentPhotoFamily;
      var btn = el("button", "photo-tab" + (isActive ? " is-active" : ""), familyLabel(family));
      btn.type = "button";
      btn.dataset.family = family;
      btn.addEventListener("click", function () { switchPhotoFamily(family); });
      tabBar.appendChild(btn);
      var group = el("div", "photo-group");
      group.dataset.family = family;
      if (!isActive) group.hidden = true;
      var head = el("div", "photo-group-head");
      head.appendChild(el("h3", "photo-group-title", familyLabel(family)));
      head.appendChild(el("span", "photo-group-count", list.length + " styles"));
      group.appendChild(head);
      var grid = el("div", "photo-grid" + (family === families[0] ? " is-featured" : ""));
      list.forEach(function (photo) { grid.appendChild(buildPhotoFigure(photo)); });
      group.appendChild(grid);
      groups.push(group);
    });
    wrap.appendChild(tabBar);
    groups.forEach(function (g) { wrap.appendChild(g); });
    if (others.length) {
      var grid2 = el("div", "photo-grid");
      others.forEach(function (photo) { grid2.appendChild(buildPhotoFigure(photo)); });
      wrap.appendChild(grid2);
    }
    section.hidden = false;
  }

  function switchPhotoFamily(family) {
    currentPhotoFamily = family;
    var y = window.scrollY;
    document.querySelectorAll(".photo-tab").forEach(function (t) {
      t.classList.toggle("is-active", t.dataset.family === family);
    });
    document.querySelectorAll(".photo-group").forEach(function (g) {
      g.hidden = g.dataset.family !== family;
    });
    window.scrollTo(0, y);
  }

  function renderBleachGuide() {
    var guide = localizedGuide();
    if (!guide) return;
    document.getElementById("guide-intro").textContent = guide.intro || "";
    var rows = document.getElementById("guide-rows");
    rows.innerHTML = "";
    (guide.rows || []).forEach(function (row) {
      var item = el("div", "guide-row");
      var head = el("div", "guide-row-head");
      head.appendChild(el("span", "guide-family", row.family));
      head.appendChild(el("span", "guide-count", row.count));
      item.appendChild(head);
      item.appendChild(el("p", "guide-examples", row.examples));
      item.appendChild(el("p", "guide-menu", row.menu));
      rows.appendChild(item);
    });
    var notes = document.getElementById("guide-notes");
    notes.innerHTML = "";
    (guide.notes || []).forEach(function (n) { notes.appendChild(el("p", "note", n)); });
    var links = document.getElementById("guide-links");
    links.innerHTML = "";
    (guide.experimentLinks || []).forEach(function (l) {
      var a = el("a", "guide-link", l.label + " ↗");
      a.href = l.url;
      a.target = "_blank";
      a.rel = "noopener";
      links.appendChild(a);
    });
  }

  function renderBeforeAfter() {
    var ba = localizedBA();
    if (!ba) return;
    document.getElementById("ba-intro").textContent = ba.intro || "";
    var wrap = document.getElementById("ba-slider-wrap");
    wrap.innerHTML = "";
    (ba.sliders || []).forEach(function (sl) {
      var block = el("div", "ba-item");
      var pair = el("div", "ba-pair");
      function baFigure(src, alt, tagText, tagClass) {
        var fig = el("figure", "ba-fig");
        var img = document.createElement("img");
        img.src = src;
        img.alt = alt;
        img.loading = "lazy";
        fig.appendChild(img);
        fig.appendChild(el("figcaption", "ba-tag " + tagClass, tagText));
        return fig;
      }
      pair.appendChild(baFigure(sl.before, (sl.label || t("baDefaultLabel")) + "（" + t("baBefore") + "）", "Before", "ba-tag-before"));
      pair.appendChild(el("span", "ba-arrow", "→"));
      pair.appendChild(baFigure(sl.after, (sl.label || t("baDefaultLabel")) + "（" + t("baAfter") + "）", "After", "ba-tag-after"));
      block.appendChild(pair);
      if (sl.label) block.appendChild(el("p", "ba-caption", sl.label));
      if (sl.note) block.appendChild(el("p", "ba-note", sl.note));
      if (sl.url) {
        var link = el("a", "ba-reel-link", t("reelLink"));
        link.href = sl.url;
        link.target = "_blank";
        link.rel = "noopener";
        block.appendChild(link);
      }
      wrap.appendChild(block);
    });
    if ((ba.sliders || []).length) wrap.appendChild(el("p", "note", t("baSliderNote")));
    var cards = document.getElementById("reel-cards");
    cards.innerHTML = "";
    (ba.reels || []).forEach(function (reel) {
      var a = el("a", "reel-card");
      a.href = reel.url;
      a.target = "_blank";
      a.rel = "noopener";
      var thumb = el("span", "reel-thumb");
      if (reel.img) {
        var img = document.createElement("img");
        img.src = reel.img;
        img.alt = reel.title;
        img.loading = "lazy";
        thumb.appendChild(img);
      }
      thumb.appendChild(el("span", "reel-play", "▶"));
      a.appendChild(thumb);
      var body = el("span", "reel-body");
      body.appendChild(el("span", "reel-card-title", reel.title));
      if (reel.note) body.appendChild(el("span", "reel-card-note", reel.note));
      body.appendChild(el("span", "reel-card-link", t("reelLink")));
      a.appendChild(body);
      cards.appendChild(a);
    });
  }

  function renderUpdated() {
    var text = t("updatedNote", { date: formatDisplayDate(DATA.updatedAt) });
    document.getElementById("updated-note").textContent = text;
    document.getElementById("footer-updated").textContent = text + t("footerUpdatedSuffix");
  }

  // ---------- Phrase chunking (line-break control) ----------
  // Splits Japanese/Chinese/Korean text into word-sized inline-block spans so
  // lines never break in the middle of a word (e.g. 変化 split across lines).
  var PHRASE_SELECTORS = "#ba-intro, .ba-caption, .ba-note, .note, .faq-a, .faq-a p, .price-detail, .price-name, .price-group-title, .price-intro, .guide-family, .guide-menu, .photo-fade, .photo-fade-text, .photo-grid figcaption, .hero-photo figcaption, .guide-examples, .reel-card-note, .hero-lead, .hero-sub, .hero-note, .profile-lead, .profile-list li, .form-intro, .hero-points li, .hope-set-summary, .access-block p, .policy-text, .policy-closing, .policy-when, .policy-fee, #flow-steps li p, .slot-special, .fade-intro, #guide-intro";

  function segmentPhrases(text) {
    try {
      if (typeof Intl !== "undefined" && Intl.Segmenter) {
        var seg = new Intl.Segmenter(currentLang, { granularity: "word" });
        // 1) 「…」「…」『…』（…）は途中で割らない単位として先に切り出す
        var units = [];
        var re = /「[^」]{1,10}」|『[^』]{1,10}』|（[^）]{1,10}）/g;
        var lastIdx = 0, m;
        var pushWords = function (str) {
          if (!str) return;
          var it = seg.segment(str)[Symbol.iterator](), step;
          while (!(step = it.next()).done) units.push(step.value.segment);
        };
        while ((m = re.exec(text)) !== null) {
          pushWords(text.slice(lastIdx, m.index));
          units.push(m[0]);
          lastIdx = m.index + m[0].length;
        }
        pushWords(text.slice(lastIdx));

        // 2) 句読点・閉じ括弧は前へ、開き括弧は次へくっつける
        var merged = [];
        var pendingOpen = "";
        units.forEach(function (p) {
          if (p === " " && currentLang === "ja") return;
          if (/^[「『（【¥]$/.test(p) || /^[0-9０-９]$/.test(p) || /^[大小新]$/.test(p)) { pendingOpen += p; return; }
          p = pendingOpen + p; pendingOpen = "";
          if (/^[、。！？：；・…」』）】＋／〜]+$/.test(p) && merged.length) merged[merged.length - 1] += p;
          else merged.push(p);
        });
        if (pendingOpen) merged.push(pendingOpen);

        if (merged.length > 1) {
          // 3) 助詞・活用語尾・接尾語を前の文節へ寄せる（文節らしく）
          var bunsetsu = [];
          merged.forEach(function (p) {
            var prev = bunsetsu[bunsetsu.length - 1] || "";
            var glue = bunsetsu.length && !/[。！？]$/.test(prev) && !/番地$/.test(prev) && (
              /^[ぁ-ん][、。！？]?$/.test(p) ||
              /^[ぁ-ん]{2}[、。！？]?$/.test(p) ||
              (/^[一-龯]$/.test(p) && /[一-龯ぁ-ん]$/.test(prev)) ||
              (/^[一-龯][ぁ-ん][、。！？・]?$/.test(p) && prev.length <= 8 && /[一-龯ぁ-んァ-ヶー]$/.test(prev)) ||
              /^(をもって|もって|として|について|によって|において|に対して|ために|ように|こと|もの|とき|ところ)[、。！？]?$/.test(p) ||
              (/^[A-Za-z][A-Za-z0-9]*$/.test(p) && prev.length <= 4 && /[一-龯ぁ-ん]$/.test(prev)) ||
              /^(枠|日|時|分|円|名|回|つ|個|本|枚|％|%|ヶ月|週間|時間|だけ|のみ|ほど|くらい|すると|状態|ぐらい|など|まで|から|より|でも|では|には|ても|てもら|ていただ|いただ|ください|ます|です|ました|でした|ません|せん|ない|たい|れる|られる|おり|おります|いたし|いたします|ござい|ございます|ございますので|いただいております|承っております|あります|お願い|お願いいたします)[、。！？・]?$/.test(p) ||
              /^[0-9０-９]+$/.test(p) && /第$/.test(prev)
            );
            // 「ご」「お」は次の語の頭に付ける（ご案内・ご希望を割らない）
            if (p === "ご" || p === "お") {
              bunsetsu.push(p);
            } else if (glue) {
              bunsetsu[bunsetsu.length - 1] += p;
            } else if ((prev === "ご" || prev === "お")) {
              bunsetsu[bunsetsu.length - 1] += p;
            } else {
              bunsetsu.push(p);
            }
          });

          // 4) 短い文節同士だけ軽くまとめる。長くしすぎると行のムラが出るので上限は短め
          var phrases = [];
          bunsetsu.forEach(function (p) {
            var last = phrases[phrases.length - 1];
            var katakanaCont = last && /[ァ-ヶー]$/.test(last) && /^[ァ-ヶー]/.test(p);
            // 「場合もございますので」「キャンセル料金を…」はひと繋がりにする
            var longJoin = last && (/ございますので、?$/.test(p) ||
              (/キャンセル$/.test(last) && /^料金/.test(p)) ||
              (/(できる|となる|難しい)$/.test(last) && /^場合/.test(p)) ||
              /^できる場合/.test(p) || p === "できる" ||
              /・$/.test(last) ||
              (/空き$/.test(last) && /^状況/.test(p)) ||
              (/ハイ$/.test(last) && /^トーン/.test(p)) ||
              (/(ござい|いただいて|になり)$/.test(last) && /^(ます|おります)/.test(p)) ||
              (/添い$/.test(last) && /^やすい/.test(p)) ||
              (/暗染め$/.test(last) && /^履歴/.test(p)) ||
              (/出雲市$/.test(last) && /^出身/.test(p)) ||
              (/抜き$/.test(last) && /^っぱなし/.test(p)) ||
              (/っぱなし$/.test(last) && /^ブリーチ/.test(p)) ||
              (/にし$/.test(last) && /^みにくい/.test(p)) ||
              (/特別$/.test(last) && /^配合/.test(p)) ||
              (/美容$/.test(last) && /^を通して/.test(p)) ||
              (/スパイス$/.test(last) && /^カレー/.test(p)) ||
              (/長$/.test(last) && /^さ・/.test(p)) ||
              (/「〜」$/.test(last) && /^表記/.test(p)) ||
              (/正確な$/.test(last) && /^(金額|回数)/.test(p)) ||
              (/事前$/.test(last) && /^カウンセリング/.test(p)) ||
              (/セルフ$/.test(last) && /^カラー/.test(p)) ||
              (/縮毛$/.test(last) && /^矯正/.test(p)) ||
              (/必要な$/.test(last) && /^回数/.test(p)) ||
              (/ブリーチ$/.test(last) && /^何回/.test(p)) ||
              (/—$/.test(last) && /^—/.test(p)) ||
              (/履歴からの$/.test(last) && /^ハイ/.test(p)) ||
              (/ブリーチ$/.test(last) && /^特化/.test(p)) ||
              (/特化美容師、$/.test(last) && /^Okayu/.test(p)) ||
              (/特化$/.test(last) && /^美容師/.test(p)) ||
              (/美容師、$/.test(last) && /^Okayu/.test(p)) ||
              (/過程も$/.test(last) && /^綺麗に/.test(p)) ||
              (/綺麗に$/.test(last) && /^見える/.test(p)) ||
              (/色落ち後の$/.test(last) && /^色味/.test(p)) ||
                            (/プレ$/.test(last) && /^カウンセリング/.test(p)) ||
              (/送信」$/.test(last) && /^用/.test(p)) ||
              (/〜$/.test(last) && /^[0-9]/.test(p)) ||
              (/単品$/.test(last) && /^メニュー/.test(p)) ||
              (/ブリーチ$/.test(last) && /^なし/.test(p)) ||
              (/ティー$/.test(last) && /^系/.test(p)) ||
              (/料金$/.test(last) && /^タブ/.test(p)) ||
              (/ガイド」$/.test(last) && /^を/.test(p)) ||
              (/好み$/.test(last) && /^（/.test(p)) ||
              (/落ちて$/.test(last) && /^ほしい/.test(p)) ||
              (/ヶ月$/.test(last) && /^以内/.test(p)) ||
              (/セルフカラーの$/.test(last) && /^履歴/.test(p)) ||
              (/Instagramで$/.test(last) && /^発信/.test(p)) ||
              (/中明度$/.test(last) && /^カラー/.test(p)) ||
              (/変更は$/.test(last) && /^基本的/.test(p)) ||
              (/無断$/.test(last) && /^キャンセル/.test(p)) ||
              (/%の$/.test(last) && /^キャンセル/.test(p)) ||
              (/欄の$/.test(last) && /^キャンセル/.test(p)) ||
                            (/明る$/.test(last) && /^さ/.test(p)) ||
              (/ミルク$/.test(last) && /^ティー/.test(p)) ||
              (/シルバー$/.test(last) && /^系/.test(p)) ||
              (/「ブリーチ$/.test(last) && /^回数/.test(p)) ||
              (/施術$/.test(last) && /^スタイル/.test(p)) ||
              (/ムラが出$/.test(last) && /^やすい/.test(p)) ||
              (/^ムラ$/.test(last) && /^修正/.test(p)) ||
              (/や中$/.test(last) && /^明度/.test(p)) ||
              (/アクセス$/.test(last) && /^欄/.test(p)) ||
              (/キャンセル$/.test(last) && /^ポリシー/.test(p)) ||
              (/ロング$/.test(last) && /^料金/.test(p)) ||
              (/ブロー$/.test(last) && /^代/.test(p)) ||
                            (/^〒$/.test(last) && /^[0-9]/.test(p)) ||
              (/670$/.test(last) && /^-/.test(p)) ||
              (/-$/.test(last) && /^0901/.test(p)) ||
              (/姫路市$/.test(last) && /^西二階町/.test(p)) ||
              (/西二階町$/.test(last) && /^121/.test(p)) ||
              (/121$/.test(last) && /^番地/.test(p)) ||
              (/Mep$/.test(last) && /^大手前/.test(p)) ||
              (/大手前$/.test(last) && /^ビル/.test(p)) ||
              (/ビル$/.test(last) && /^2F/.test(p)) ||
              (/原則$/.test(last) && /^1回/.test(p)) ||
              (/キャンセルなど$/.test(last) && /^に/.test(p)) ||
              (/遅れる$/.test(last) && /^場合は/.test(p)) ||
              (/早めに$/.test(last) && /^ご連絡/.test(p)) ||
              (/ご連絡$/.test(last) && /^いただくよう/.test(p)) ||
              (/いただくよう$/.test(last) && /^お願い/.test(p)) ||
              (/お願い$/.test(last) && /^いたします/.test(p)) ||
              (/メニュー$/.test(last) && /^変更も/.test(p)) ||
              (/変更も$/.test(last) && /^分かり/.test(p)) ||
              (/分かり$/.test(last) && /^次第/.test(p)) ||
              (/法的$/.test(last) && /^措置/.test(p)) ||
              (/措置を$/.test(last) && /^取らせて/.test(p)) ||
              (/取らせて$/.test(last) && /^いただく/.test(p)) ||
              (/いただく$/.test(last) && /^場合も/.test(p)) ||
              (/ご希望日があれば$/.test(last) && /^ご相談ください/.test(p)) ||
              (/ご案内できない$/.test(last) && /^場合も/.test(p)) ||
              (/場合も$/.test(last) && /^ございます/.test(p)) ||
              (/ただし、$/.test(last) && /^ご案内/.test(p)) ||
              (/は前$/.test(last) && /^処理/.test(p)));
            var joinable = last && !/[。！？]$/.test(last) &&
              ((last.length <= 6 && !(/の$/.test(last) && /^[ァ-ヶー]{4,}$/.test(p)) &&
                (last.length + p.length <= (katakanaCont ? 14 : 10)) &&
                (/(で|に|を|が|は|の|へ|と|や|から|まで|〜|＋|／)$/.test(last) || katakanaCont ||
                 (/[一-龯]$/.test(last) && /^[一-龯]/.test(p) && last.length + p.length <= 8))) ||
               (longJoin && last.length + p.length <= (/^(カレー|矯正)/.test(p) ? 26 : 20)));
            if (joinable) phrases[phrases.length - 1] += p;
            else phrases.push(p);
          });
          // 5) 行幅を超える長い塊は単語の切れ目で分ける（塊の途中で割れるのを防ぐ）
          var out = [];
          phrases.forEach(function (ph) {
            if (ph.length <= 26) { out.push(ph); return; }
            var words = [];
            try {
              var wseg = new Intl.Segmenter("ja", { granularity: "word" });
              for (var w of wseg.segment(ph)) words.push(w.segment);
            } catch (e2) { words = [ph]; }
            var cur = "";
            words.forEach(function (w) {
              if (cur && cur.length + w.length > 16 && !/[・（]$/.test(cur) && !/^[、。）・]/.test(w)) {
                out.push(cur); cur = w;
              } else cur += w;
            });
            if (cur) out.push(cur);
          });
          return out;
        }
      }
    } catch (e) { /* fall through */ }
    return text.match(/[^、。！？]+[、。！？]?/g) || [text];
  }

  function chunkElement(elm) {
    if (!elm || currentLang === "en") return;
    if (elm.dataset.chunked) return;
    var nodes = Array.prototype.slice.call(elm.childNodes);
    var did = false;
    nodes.forEach(function (n) {
      if (n.nodeType !== 3) return;
      var text = n.textContent;
      if (!text || text.length < 8) return;
      var chunks = segmentPhrases(text);
      if (!chunks || chunks.length < 2) return;
      var frag = document.createDocumentFragment();
      chunks.forEach(function (c) {
        var s = document.createElement("span");
        s.className = "nb";
        s.textContent = c;
        frag.appendChild(s);
      });
      elm.replaceChild(frag, n);
      did = true;
    });
    if (did) elm.dataset.chunked = "1";
  }

  function chunkPhrases(root) {
    if (currentLang === "en") return;
    (root || document).querySelectorAll(PHRASE_SELECTORS).forEach(chunkElement);
  }

  // ---------- i18n ----------

  function applyStaticI18n() {
    document.documentElement.lang = currentLang;
    document.title = t("docTitle");
    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      n.textContent = t(n.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (n) {
      n.innerHTML = t(n.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (n) {
      n.setAttribute("placeholder", t(n.getAttribute("data-i18n-ph")));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (n) {
      var vars = {};
      var num = n.getAttribute("data-i18n-n");
      if (num) vars.n = num;
      n.setAttribute("aria-label", t(n.getAttribute("data-i18n-aria"), vars));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (n) {
      n.setAttribute("alt", t(n.getAttribute("data-i18n-alt")));
    });
    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.lang === currentLang);
    });
    var sw = document.getElementById("lang-switch");
    if (sw) sw.setAttribute("aria-label", t("langLabel"));
    var note = document.getElementById("line-lang-note");
    if (note) {
      if (currentLang === "ja") {
        note.hidden = true;
        note.textContent = "";
      } else {
        note.hidden = false;
        note.textContent = t("lineLangNote");
      }
    }
  }


  var revealIO = null;
  var revealIOHero = null;
  function setupReveal() {
    if (!("IntersectionObserver" in window)) return;
    if (!revealIO) {
      revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-in"); revealIO.unobserve(en.target); }
        });
      }, { threshold: 0.06, rootMargin: "0px 0px -6% 0px" });
    }
    if (!revealIOHero) {
      revealIOHero = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-in"); revealIOHero.unobserve(en.target); }
        });
      }, { threshold: 0, rootMargin: "0px 0px -35% 0px" });
    }
    function arm(selector, variant, stagger) {
      var list = document.querySelectorAll(selector);
      list.forEach(function (elm, idx) {
        if (elm.classList.contains("is-in")) return;
        elm.classList.add("reveal");
        if (variant) elm.classList.add(variant);
        if (stagger) elm.style.transitionDelay = ((idx % 6) * 35) + "ms";
        revealIO.observe(elm);
      });
    }
    arm(".sec-head", "reveal-left", false);
    arm(".section", "", false);
    arm(".hero-rest", "", false);
    arm(".cal-grid .day, .day", "", true);
    arm(".slot-btn", "", true);
    arm(".field", "", false);
    arm(".hist-group", "", true);
    arm(".price-item", "", true);
    arm(".price-group-title", "reveal-left", false);
    arm(".bleach-row", "", true);
    arm(".photo-grid figure", "reveal-zoom", true);
    arm(".ba-pair", "", true);
    arm(".reel-card", "reveal-zoom", true);
    arm(".faq-item, .faq details", "", true);
    arm(".flow-step, .step", "reveal-left", true);
    arm(".policy-table tr", "", true);
    arm(".access-card, .map-wrap, .durations li", "", true);
    arm(".hero-points li", "", true);
    arm(".cta-btn, .submit-btn, .line-btn", "reveal-zoom", false);
    arm("footer, .site-footer", "", false);
    document.querySelectorAll(".hero-jp, .hero-lead").forEach(function (elm) {
      if (elm.classList.contains("is-in")) return;
      elm.classList.add("reveal");
      revealIOHero.observe(elm);
    });
  }

  function setLanguage(lang) {
    if (LANGS.indexOf(lang) === -1) return;
    var y = window.scrollY;
    currentLang = lang;
    try { window.localStorage.setItem("okayu-lang", lang); } catch (e) { /* ignore */ }
    applyStaticI18n();
    renderUpdated();
    renderCalendar();
    renderDayDetail(selectedDate || todayISO);
    setupReveal();
    buildMenuPills();
    buildHopeTimeOptions();
    refreshHopeOptions();
    renderFaq();
    renderPrices();
    renderBleachGuide();
    renderAccess();
    renderFlow();
    renderPhotos();
    renderBeforeAfter();
    updateGeneratedLead();

    // Scroll reveal (max)
    setupReveal();
    chunkPhrases();
    window.scrollTo(0, y);
  }

  function initLang() {
    var saved = null;
    try { saved = window.localStorage.getItem("okayu-lang"); } catch (e) { /* ignore */ }
    if (saved && LANGS.indexOf(saved) !== -1) currentLang = saved;
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { setLanguage(btn.dataset.lang); });
    });
  }

  function init() {
    initLang();
    applyStaticI18n();
    initTabs();
    renderUpdated();
    renderCalendar();
    renderDayDetail(todayISO);
    selectDay(todayISO);
    initForm();
    renderFaq();
    renderPrices();
    renderBleachGuide();
    renderAccess();
    renderFlow();
    renderPhotos();
    renderBeforeAfter();
    chunkPhrases();
    applyDeepLink();
    setupReveal();
    // 空き状況の最新データを編集ページの保存内容から反映
    if (window.fetch) {
      fetch("https://okayu-availability.shionhirose1202.workers.dev/api/availability", { cache: "no-store" })
        .then(function (r) { return r.json(); })
        .then(function (saved) {
          if (!saved || !Array.isArray(saved.slots)) return;
          DATA.slots = saved.slots;
          DATA.closedDates = saved.closedDates || [];
          DATA.openDates = saved.openDates || [];
          if (saved.updatedAt) DATA.updatedAt = saved.updatedAt;
          renderUpdated();
          renderCalendar();
          renderDayDetail(selectedDate || todayISO);
          refreshHopeOptions();
          setupReveal();
        })
        .catch(function () { /* 初期データのまま表示 */ });
    }
  }

  function applyDeepLink() {
    try {
      var params = new URLSearchParams(window.location.search);
      var tab = params.get("tab");
      if (tab && ["availability", "styles", "price", "access", "flow"].indexOf(tab) !== -1) {
        switchTab(tab);
        if (tab === "availability") {
          var scrollToCalendar = function () {
            var panel = document.getElementById("panel-availability");
            if (panel) panel.scrollIntoView({ behavior: "auto", block: "start" });
          };
          setTimeout(scrollToCalendar, 60);
          setTimeout(scrollToCalendar, 700);
        }
      }
      if (params.get("goto") === "form" || window.location.hash === "#form-card") {
        setTimeout(function () {
          document.getElementById("form-card").scrollIntoView({ behavior: "smooth" });
        }, 350);
      }
    } catch (e) { /* ignore */ }
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }

  // Exposed for verification scripts
  if (typeof window !== "undefined") {
    window.OKAYU_APP = {
      buildSlotOptions: buildSlotOptions,
      buildMessage: buildMessage,
      buildLineUrl: buildLineUrl,
      dayStatus: dayStatus,
      dateBlockReason: dateBlockReason,
      isRegularClosed: isRegularClosed,
      formatMD: formatMD,
      formatJapaneseDate: formatJapaneseDate,
      hopeText: hopeText,
      hopeKey: hopeKey,
      setCalendarMonth: setCalendarMonth,
      getCalendarMonthIndex: getCalendarMonthIndex,
      setLanguage: setLanguage,
      segmentPhrases: segmentPhrases,
      chunkPhrases: chunkPhrases,
      getLanguage: function () { return currentLang; },
      t: t
    };
  }
})();
