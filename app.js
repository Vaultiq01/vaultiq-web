(function () {
  const cfg = window.VAULTIQ_SUPPORT_CONFIG || {};
  const dict = window.VAULTIQ_I18N || {};
  const langOrder = window.VAULTIQ_I18N_LANGS || ["en", "sv"];
  const langLabels = window.VAULTIQ_I18N_LABELS || { auto: "Auto (System)", en: "English", sv: "Svenska" };
  const LANG_STORAGE_KEY = "vaultiq_web_lang";

  function detectSystemLanguage() {
    const candidates = Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language || "en"];
    for (const raw of candidates) {
      const two = String(raw || "").toLowerCase().split("-")[0];
      const mapped = (two === "nb" || two === "nn") ? "no" : two;
      if (dict[mapped]) return mapped;
    }
    return "en";
  }

  function loadLanguagePreference() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "auto" || (saved && dict[saved])) return saved;
    } catch {
      // Ignore storage restrictions
    }
    return "auto";
  }

  let pref = loadLanguagePreference();
  let lang = pref === "auto" ? detectSystemLanguage() : pref;
  if (!dict[lang]) lang = "en";
  let selectedAmount = 10;

  function applyConfig() {
    const bindLink = (id, url) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (!url) {
        el.style.display = "none";
      } else {
        el.href = url;
        el.style.display = "inline-flex";
      }
    };

    bindLink("bmacLink", cfg.buyMeACoffeeUrl);
    bindLink("ghSponsorsLink", cfg.gitHubSponsorsUrl);
    bindLink("paypalLink", cfg.payPalMeUrl);
    bindLink("stripeLink", cfg.stripeDonateUrl);

    const fbFormspree = document.getElementById("fbFormspreeBtn");
    const fbEmail = document.getElementById("fbEmailBtn");
    const fbGitHub = document.getElementById("fbGitHubBtn");
    const supportBtn = document.getElementById("supportEmailBtn");
    const supportFormspree = document.getElementById("supportFormspreeBtn");
    const supportReply = document.getElementById("supportReplyEmailInput");
    if (fbFormspree && cfg.formspreeEndpoint) fbFormspree.style.display = "inline-flex";
    if (supportFormspree && cfg.formspreeEndpoint) supportFormspree.style.display = "inline-flex";
    if (supportReply && cfg.formspreeEndpoint) supportReply.style.display = "block";
    if (fbEmail && !cfg.featureRequestEmail) fbEmail.style.display = "none";
    if (fbGitHub && !cfg.gitHubIssuesNewUrl) fbGitHub.style.display = "none";
    if (supportBtn && !cfg.featureRequestEmail) supportBtn.style.display = "none";
  }

  function updateAmounts() {
    const pills = document.querySelectorAll(".amount-pill");
    if (pills.length === 0) return;

    pills.forEach((pill) => {
      const val = lang === "sv" ? pill.dataset.sek : pill.dataset.usd;
      if (val && val !== "custom") {
        const labelText = lang === "sv" ? `${val} kr` : `$${val}`;
        pill.childNodes[0].nodeValue = labelText + " ";
        if (pill.classList.contains("active")) {
          selectedAmount = val;
        }
      }
    });

    const amountTag = document.getElementById("selectedAmountTag");
    const customInput = document.getElementById("customAmountInput");
    if (amountTag) {
      const customVal = customInput ? customInput.value : "";
      const shown = selectedAmount === "custom" ? (customVal || "?") : selectedAmount;
      amountTag.textContent = lang === "sv" ? `${shown} kr` : `$${shown}`;
    }
  }

  function populateLanguageSelector() {
    const select = document.getElementById("langSelect");
    if (!select) return;
    if (select.options.length === 0) {
      const autoOpt = document.createElement("option");
      autoOpt.value = "auto";
      autoOpt.textContent = `${langLabels.auto || "Auto (System)"} (${(langLabels[detectSystemLanguage()] || "English")})`;
      select.appendChild(autoOpt);

      langOrder.forEach((code) => {
        const opt = document.createElement("option");
        opt.value = code;
        opt.textContent = langLabels[code] || code.toUpperCase();
        select.appendChild(opt);
      });

      select.addEventListener("change", () => {
        pref = select.value;
        try {
          localStorage.setItem(LANG_STORAGE_KEY, pref);
        } catch {
          // Ignore storage restrictions
        }
        lang = pref === "auto" ? detectSystemLanguage() : pref;
        if (!dict[lang]) lang = "en";
        applyLanguage();
      });
    }
    select.value = pref;
  }

  function updateDocumentTitle(strings) {
    const p = (window.location.pathname || "").toLowerCase();
    if (p.endsWith("roadmap.html") && strings.pageTitleRoadmap) {
      document.title = strings.pageTitleRoadmap;
    } else if (p.endsWith("feedback.html") && strings.pageTitleFeedback) {
      document.title = strings.pageTitleFeedback;
    } else if (p.endsWith("donate.html") && strings.pageTitleDonate) {
      document.title = strings.pageTitleDonate;
    } else if (p.endsWith("privacy.html") && strings.pageTitlePrivacy) {
      document.title = strings.pageTitlePrivacy;
    } else if (strings.pageTitleHome) {
      document.title = strings.pageTitleHome;
    }
  }

  function applyLanguage() {
    document.documentElement.lang = lang;
    populateLanguageSelector();

    const langBtn = document.getElementById("langToggle");
    if (langBtn) langBtn.textContent = lang.toUpperCase();

    const strings = dict[lang] || dict.en || {};
    updateDocumentTitle(strings);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (strings[key]) {
        el.textContent = strings[key];
      }
    });

    const fbTitle = document.getElementById("fbTitleInput");
    const fbBody = document.getElementById("fbBodyInput");
    if (fbTitle && strings.fbTitlePh) fbTitle.placeholder = strings.fbTitlePh;
    if (fbBody && strings.fbBodyPh) fbBody.placeholder = strings.fbBodyPh;

    const supTitle = document.getElementById("supportTitleInput");
    const supBody = document.getElementById("supportBodyInput");
    const supReply = document.getElementById("supportReplyEmailInput");
    const customAmt = document.getElementById("customAmountInput");
    if (supTitle && strings.supportTitlePh) supTitle.placeholder = strings.supportTitlePh;
    if (supBody && strings.supportBodyPh) supBody.placeholder = strings.supportBodyPh;
    if (supReply && strings.supportReplyPh) supReply.placeholder = strings.supportReplyPh;
    if (customAmt && strings.customAmountPh) customAmt.placeholder = strings.customAmountPh;

    updateAmounts();
  }

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      const idx = langOrder.indexOf(lang);
      lang = langOrder[(idx + 1) % langOrder.length];
      pref = lang;
      try {
        localStorage.setItem(LANG_STORAGE_KEY, pref);
      } catch {
        // Ignore storage restrictions
      }
      applyLanguage();
    });
  }

  document.querySelectorAll(".amount-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".amount-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      const val = lang === "sv" ? pill.dataset.sek : pill.dataset.usd;
      const customRow = document.getElementById("customAmountRow");
      const customInput = document.getElementById("customAmountInput");
      if (val === "custom") {
        selectedAmount = "custom";
        if (customRow) customRow.style.display = "flex";
        if (customInput) customInput.focus();
      } else {
        selectedAmount = val;
        if (customRow) customRow.style.display = "none";
      }
      updateAmounts();
    });
  });

  const customInput = document.getElementById("customAmountInput");
  if (customInput) {
    customInput.addEventListener("input", updateAmounts);
  }

  function readFeedback() {
    const titleEl = document.getElementById("fbTitleInput");
    const typeEl = document.getElementById("fbTypeSelect");
    const bodyEl = document.getElementById("fbBodyInput");
    const toast = document.getElementById("fbToast");
    const title = titleEl ? (titleEl.value || "").trim() : "";
    const type = typeEl ? typeEl.value : "Feature";
    const body = bodyEl ? (bodyEl.value || "").trim() : "";
    if (!title) {
      if (toast) toast.textContent = (dict[lang] || dict.en).fbNeedTitle;
      return null;
    }
    if (toast) toast.textContent = "";
    return { title: `[${type}] ${title}`, body };
  }

  const bizContactBtn = document.getElementById("bizContactBtn");
  if (bizContactBtn) {
    bizContactBtn.addEventListener("click", () => {
      const supportSection = document.getElementById("support");
      const titleEl = document.getElementById("supportTitleInput");
      const replyEl = document.getElementById("supportReplyEmailInput");
      const bodyEl = document.getElementById("supportBodyInput");
      if (titleEl && !titleEl.value.trim()) {
        titleEl.value = (dict[lang] || dict.en).bizDefaultSubject;
      }
      if (supportSection) {
        supportSection.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      if (replyEl && replyEl.style.display !== "none") {
        replyEl.focus();
      } else if (bodyEl) {
        bodyEl.focus();
      }
    });
  }

  const supportEmailBtn = document.getElementById("supportEmailBtn");
  if (supportEmailBtn) {
    supportEmailBtn.addEventListener("click", () => {
      const titleEl = document.getElementById("supportTitleInput");
      const bodyEl = document.getElementById("supportBodyInput");
      const toast = document.getElementById("supportToast");
      const subject = titleEl ? (titleEl.value || "").trim() : "";
      const body = bodyEl ? (bodyEl.value || "").trim() : "";
      if (!subject) {
        if (toast) toast.textContent = (dict[lang] || dict.en).supportNeedTitle;
        return;
      }
      if (toast) toast.textContent = "";
      if (!cfg.featureRequestEmail) return;
      const url = `mailto:${cfg.featureRequestEmail}?subject=${encodeURIComponent("[Vaultiq Support] " + subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = url;
    });
  }

  const fbEmailBtn = document.getElementById("fbEmailBtn");
  if (fbEmailBtn) {
    fbEmailBtn.addEventListener("click", () => {
      const fb = readFeedback();
      if (!fb || !cfg.featureRequestEmail) return;
      const url = `mailto:${cfg.featureRequestEmail}?subject=${encodeURIComponent("[Vaultiq] " + fb.title)}&body=${encodeURIComponent(fb.body)}`;
      window.location.href = url;
    });
  }

  const fbGitHubBtn = document.getElementById("fbGitHubBtn");
  if (fbGitHubBtn) {
    fbGitHubBtn.addEventListener("click", () => {
      const fb = readFeedback();
      if (!fb || !cfg.gitHubIssuesNewUrl) return;
      const sep = cfg.gitHubIssuesNewUrl.includes("?") ? "&" : "?";
      const url = `${cfg.gitHubIssuesNewUrl}${sep}title=${encodeURIComponent(fb.title)}&body=${encodeURIComponent(fb.body)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  const supportFormspreeBtn = document.getElementById("supportFormspreeBtn");
  if (supportFormspreeBtn) {
    supportFormspreeBtn.addEventListener("click", async () => {
      const titleEl = document.getElementById("supportTitleInput");
      const bodyEl = document.getElementById("supportBodyInput");
      const replyEl = document.getElementById("supportReplyEmailInput");
      const toast = document.getElementById("supportToast");
      const subject = titleEl ? (titleEl.value || "").trim() : "";
      const body = bodyEl ? (bodyEl.value || "").trim() : "";
      const replyEmail = replyEl ? (replyEl.value || "").trim() : "";
      if (!subject) {
        if (toast) toast.textContent = (dict[lang] || dict.en).supportNeedTitle;
        return;
      }
      if (!cfg.formspreeEndpoint) return;
      try {
        const payload = { subject: `[Vaultiq Support] ${subject}`, message: body };
        if (replyEmail) payload.email = replyEmail;
        const res = await fetch(cfg.formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          if (titleEl) titleEl.value = "";
          if (bodyEl) bodyEl.value = "";
          if (replyEl) replyEl.value = "";
          if (toast) toast.textContent = (dict[lang] || dict.en).supportSentDirectOk;
        }
      } catch {
        if (toast) toast.textContent = "Network error.";
      }
    });
  }

  const fbFormspreeBtn = document.getElementById("fbFormspreeBtn");
  if (fbFormspreeBtn) {
    fbFormspreeBtn.addEventListener("click", async () => {
      const fb = readFeedback();
      if (!fb || !cfg.formspreeEndpoint) return;
      const toast = document.getElementById("fbToast");
      try {
        const res = await fetch(cfg.formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({ title: fb.title, message: fb.body })
        });
        if (res.ok) {
          document.getElementById("fbTitleInput").value = "";
          document.getElementById("fbBodyInput").value = "";
          if (toast) toast.textContent = (dict[lang] || dict.en).fbSentDirectOk;
        }
      } catch {
        if (toast) toast.textContent = "Network error.";
      }
    });
  }

  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  applyConfig();
  applyLanguage();
})();
