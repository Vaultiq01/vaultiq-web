(function () {
  const cfg = window.VAULTIQ_SUPPORT_CONFIG || {};
  let lang = (navigator.language || "sv").toLowerCase().startsWith("sv") ? "sv" : "en";
  let selectedAmount = 100;

  const dict = {
    sv: {
      navHome: "Hem",
      navRoadmap: "Pågår nu",
      navFeedback: "Önska funktion",
      navDonate: "Frivilligt stöd",
      navPrivacy: "Integritetspolicy",
      navSupport: "Support",
      backHomeBtn: "← Till startsidan",
      heroBadge: "100 % lokalt • Reklamfritt • Zero-Knowledge",
      heroTitle1: "Håll dina lösenord",
      heroTitle2: "helt i dina egna händer.",
      heroSub: "Vaultiq är byggt för att vara fritt från molnkonto, spårning och abonnemang. Om du uppskattar appen får du gärna lämna ett frivilligt bidrag för fortsatt underhåll, säkerhetsuppdateringar och nya funktioner.",
      heroDownloadCta: "Ladda ner (Windows & Android)",
      heroStoreCta: "Microsoft Store",
      heroEdgeCta: "Edge-tillägg",
      heroRoadmapCta: "Se vad som pågår nu",
      heroFeedbackCta: "Önska funktion",
      heroDonateCta: "Stöd Vaultiq",
      rmEyebrow: "TRANSPARENT UTVECKLING",
      rmTitle: "Detta arbetar vi på just nu",
      rmSub: "Uppdatering v1.5.0 är här och nu jobbar vi på nästa steg — inklusive full temaväljare för Dark Mode & ljust läge för Windows & Android.",
      rmNext1Badge: "Nästa uppdatering",
      rmNext1Title: "Dark Mode & Ljust läge (Temaväljare)",
      rmNext1Desc: "Växla fritt mellan mörkt obsidian-tema, ljust läge eller följ Windows & Android automatiskt under Inställningar.",
      rmNext2Badge: "Under utveckling",
      rmNext2Title: "Företagslösning & Kommersiell licens",
      rmNext2Desc: "Anpassade företagslicenser och kommande funktioner som central utrullning och teamdelning utifrån företags behov.",
      rm1Badge: "Nytt i v1.5.0",
      rm1Title: "Ny design & 11 europeiska språk",
      rm1Desc: "Omdesignat gränssnitt med sidomeny på Windows och automatisk språkavkänning för bl.a. svenska, engelska, nederländska, tyska, franska, spanska, italienska, portugisiska, polska, norska & danska.",
      rm2Badge: "Nytt i v1.4.0",
      rm2Title: "Edge/Chrome-tillägg & Snabbsök",
      rm2Desc: "Webbläsartillägg för autofyll via lokal krypterad brygga, Windows systemfält och snabbgenvägen Ctrl+Shift+V.",
      rm3Badge: "Nytt i v1.4.0",
      rm3Title: "Betalkort, Anteckningar & Skärmskydd",
      rm3Desc: "Krypterade betalkort och säkra anteckningar, återställning av lösenordshistorik och skärmdumpsskydd på Windows & Android.",
      rm4Badge: "Nytt i v1.4.0",
      rm4Title: "Vaultiq Cold Key (USB + Papperskod)",
      rm4Desc: "Säkerhetskopiera och återställ hela ditt krypterade valv med fysiskt USB-minne / USB-C + personlig papperskod — räddar allt vid datorkrasch eller ominstallation.",
      rmFeedbackCta: "Har du en idé? Önska en funktion →",
      donateEyebrow: "FRIVILLIGT STÖD",
      donateTitle: "Bjud på en kaffe eller stötta underhållet",
      donateSub: "Alla funktioner i Vaultiq är alltid gratis. Ditt bidrag går direkt till utveckling, testning och nya uppdateringar.",
      tierCoffee: "Kaffe",
      tierMaintain: "Underhåll",
      tierSupporter: "Supporter",
      tierCustomTitle: "Valfritt",
      tierCustomSub: "Eget belopp",
      intlTitle: "Kort, PayPal & Buy Me a Coffee",
      intlDesc: "Välj det alternativ som passar dig bäst:",
      cardBtn: "Betala med kort",
      whyEyebrow: "VARFÖR VAULTIQ",
      whyTitle: "Byggt för säkerhet, inte prenumerationer",
      whySub: "Ditt stöd hjälper till att hålla Vaultiq uppdaterat för Windows och Android utan att behöva låsa funktioner bakom betalväggar.",
      f1Title: "Argon2id + AES-256-GCM",
      f1Desc: "Allt sparas krypterat i en samlad fil på din egen enhet. Huvudlösenordet lagras aldrig.",
      f2Title: "Krypterad backup (.vaultiq) & Cold Key",
      f2Desc: "Flytta valvet säkert mellan dator och mobil via en AES-256-GCM-krypterad backupfil eller USB + papperskod (Wi-Fi-synk pausas tillfälligt).",
      wifiNoticeTitle: "⚠ Viktigt meddelande om lokal Wi-Fi-synk",
      wifiNoticeBody: "Lokal Wi-Fi-synk mellan dator och mobil kanske inte fungerar på alla routrar och nätverk. Funktionen kommer därför troligen att tas bort i nästa uppdatering tills vi har lyckats lösa problemet. Använd istället krypterad backup (.vaultiq) eller Cold Key (USB + papperskod) under Inställningar för att flytta ditt valv säkert.",
      f3Title: "Google Authenticator & Biometri",
      f3Desc: "Stöd för Windows Hello, Android-fingeravtryck, Autofyll samt inbyggd 2FA-generator.",
      f4Title: "Zero Telemetry",
      f4Desc: "Ingen analys, inga annonser och ingen konto-registrering krävs.",
      supportBoxTitle: "Support & Kontakt",
      supportBoxDesc: "Behöver du hjälp eller har frågor? Skriv kort nedan och skicka via din e-postapp:",
      supportTitlePh: "Ämne (t.ex. Hjälp med synk)...",
      supportBodyPh: "Beskriv din fråga eller ditt problem...",
      supportReplyPh: "Din e-postadress för svar (valfritt)...",
      supportSentDirectOk: "Tack! Ditt supportärende har skickats.",
      bizBoxTitle: "Företag & kommersiell användning",
      bizTag: "Licensavtal",
      bizBoxDesc: "Vaultiq är alltid gratis för privatpersoner. Om ditt företag eller din organisation är intresserad av att använda Vaultiq i verksamheten, kontakta oss nedan så kommer vi överens om en licens för kommersiell användning.",
      bizCtaBtn: "Kontakta oss om företagslicens ↓",
      bizDefaultSubject: "Företagslicens / kommersiell användning",
      trustEyebrow: "TREDJEPARTSGRANSKNING & ÖPPEN KOD",
      trustTitle: "Verifierad säkerhet som du kan kontrollera själv",
      trustSub: "All källkod för Vaultiq ligger öppen på GitHub och skannas kontinuerligt av oberoende automatiska säkerhetsverktyg — klicka på valfri rapport nedan för att granska resultaten live:",
      tr1Badge: "Betyg A • 0 fel",
      tr1Title: "SonarCloud Säkerhetsanalys",
      tr1Desc: "Oberoende statisk analys av hela kodbasen: Security A, Reliability A och Maintainability A med 0 sårbarheter och 0 buggar.",
      tr1Link: "Visa rapport på SonarCloud →",
      tr2Badge: "Godkänd • 37/37 tester",
      tr2Title: "GitHub CodeQL & Kryptotester",
      tr2Desc: "Varje uppdatering byggs från grunden på GitHubs servrar med CodeQL-säkerhetsskanning (C# & JS) samt 37 automatiska kryptografi- och synktester.",
      tr2Link: "Visa körningar på GitHub Actions →",
      tr3Badge: "Publik källkod & SHA-256",
      tr3Title: "Full källkod, SECURITY.md & Checksums",
      tr3Desc: "Granska Argon2id, AES-256-GCM, Cold Key och NativeHost själv på GitHub och verifiera nedladdade filer med SHA-256-kontrollsummor.",
      tr3Link: "Läs SECURITY.md på GitHub →",
      tr4Badge: "Butiksgranskad",
      tr4Title: "Godkänd i Microsoft Store & Edge",
      tr4Desc: "Både Windows-appen (v1.4.0 i Store, v1.5.0 under utgivning) och webbläsartillägget har genomgått Microsofts certifierings- och säkerhetsgranskning.",
      tr4Link: "Öppna Microsoft Store →",
      supportEmailBtn: "Skicka support via e-post",
      supportNeedTitle: "Skriv minst ett ämne för ditt supportärende.",
      fbEyebrow: "FEEDBACK & IDÉER",
      fbTitle: "Önska en ny funktion till Vaultiq",
      fbSub: "Saknar du något eller har du ett förslag? Skicka in din idé direkt via e-post eller GitHub — ingen valvdata bifogas någonsin.",
      fbTypeFeature: "Ny funktion",
      fbTypeDesign: "Design / UX",
      fbTypeBug: "Buggrapport",
      fbTitlePh: "Titel på din idé...",
      fbBodyPh: "Beskriv hur funktionen skulle fungera...",
      fbSendDirect: "Skicka direkt",
      fbSendEmail: "Skicka via e-post",
      fbSendGitHub: "Skapa på GitHub",
      fbNeedTitle: "Skriv minst en titel på din idé.",
      fbSentDirectOk: "Tack! Ditt förslag har skickats."
    },
    en: {
      navHome: "Home",
      navRoadmap: "Roadmap",
      navFeedback: "Request Feature",
      navDonate: "Donate",
      navPrivacy: "Privacy Policy",
      navSupport: "Support",
      backHomeBtn: "← Back to Home",
      heroBadge: "100% Local • Ad-Free • Zero-Knowledge",
      heroTitle1: "Keep your passwords",
      heroTitle2: "truly in your own hands.",
      heroSub: "Vaultiq is built to stay free from cloud lock-in, tracking, and subscriptions. If you enjoy using it, consider leaving a voluntary tip to support ongoing maintenance and updates.",
      heroDownloadCta: "Download (Windows & Android)",
      heroStoreCta: "Microsoft Store",
      heroEdgeCta: "Edge Extension",
      heroRoadmapCta: "See what's in progress",
      heroFeedbackCta: "Request Feature",
      heroDonateCta: "Support Vaultiq",
      rmEyebrow: "ACTIVE DEVELOPMENT",
      rmTitle: "What we are working on right now",
      rmSub: "Update v1.5.0 is out, and we are now working on the next update — including a full Dark & Light Mode theme switcher across Windows & Android.",
      rmNext1Badge: "Next update",
      rmNext1Title: "Dark Mode & Light Mode (Theme Switcher)",
      rmNext1Desc: "Freely switch between the dark obsidian theme, light mode, or follow your Windows & Android system appearance in Settings.",
      rmNext2Badge: "In development",
      rmNext2Title: "Business Edition & Commercial Licensing",
      rmNext2Desc: "Tailored commercial licenses and upcoming business capabilities such as central deployment and team sharing.",
      rm1Badge: "New in v1.5.0",
      rm1Title: "Redesigned UI & 11 European Languages",
      rm1Desc: "Sleek obsidian desktop sidebar layout plus OS auto-detect across Swedish, English, Dutch, German, French, Spanish, Italian, Portuguese, Polish, Norwegian & Danish.",
      rm2Badge: "New in v1.4.0",
      rm2Title: "Edge/Chrome Extension & Quick Search",
      rm2Desc: "Browser autofill extension via an encrypted local bridge, Windows system tray mode, and global Ctrl+Shift+V hotkey.",
      rm3Badge: "New in v1.4.0",
      rm3Title: "Cards, Notes & Screen Protection",
      rm3Desc: "Encrypted payment cards and secure notes, one-click password history restore, and screenshot protection on Windows & Android.",
      rm4Badge: "New in v1.4.0",
      rm4Title: "Vaultiq Cold Key (USB + Paper Code)",
      rm4Desc: "Back up and restore your entire encrypted vault with a physical USB drive / USB-C + personal paper code — recover everything after a crash or fresh OS install.",
      rmFeedbackCta: "Have an idea? Request a feature →",
      donateEyebrow: "VOLUNTARY SUPPORT",
      donateTitle: "Buy a coffee or support maintenance",
      donateSub: "Every feature in Vaultiq is free forever. Your tip directly supports maintenance, security testing, and updates.",
      tierCoffee: "Coffee",
      tierMaintain: "Maintenance",
      tierSupporter: "Supporter",
      tierCustomTitle: "Custom",
      tierCustomSub: "Any amount",
      intlTitle: "Card, PayPal & Buy Me a Coffee",
      intlDesc: "Pick the option that works best for you:",
      cardBtn: "Pay by card",
      whyEyebrow: "WHY VAULTIQ",
      whyTitle: "Built for security, not subscriptions",
      whySub: "Your support keeps Vaultiq maintained on Windows and Android without locking features behind paywalls.",
      f1Title: "Argon2id + AES-256-GCM",
      f1Desc: "Everything stays encrypted in one local file on your device. Your master password is never saved.",
      f2Title: "Encrypted Backup (.vaultiq) & Cold Key",
      f2Desc: "Move your vault safely between PC and phone using an AES-256-GCM encrypted backup file or USB + paper code (Wi-Fi Sync is temporarily being phased out).",
      wifiNoticeTitle: "⚠ Important Notice: Local Wi-Fi Sync",
      wifiNoticeBody: "Local Wi-Fi Sync between PC and phone may not work reliably on all routers and networks. Because of this, Wi-Fi Sync will likely be removed in the next update until we have solved the underlying issue. In the meantime, please use Encrypted Backup (.vaultiq) or Cold Key (USB + Paper Code) in Settings to move your vault safely between devices.",
      f3Title: "Google Authenticator & Biometrics",
      f3Desc: "Supports Windows Hello, Android Fingerprint, Android Autofill, and built-in 2FA codes.",
      f4Title: "Zero Telemetry",
      f4Desc: "No analytics, no ads, and no account sign-up required.",
      supportBoxTitle: "Support & Contact",
      supportBoxDesc: "Need help or have questions? Write briefly below and send via your email app:",
      supportTitlePh: "Subject (e.g. Help with sync)...",
      supportBodyPh: "Describe your question or issue...",
      supportReplyPh: "Your email for a reply (optional)...",
      supportSentDirectOk: "Thank you! Your support request has been sent.",
      bizBoxTitle: "Business & Commercial Use",
      bizTag: "Commercial License",
      bizBoxDesc: "Vaultiq is always free for personal, non-commercial use. If your company or organization is interested in using Vaultiq commercially, contact us below to agree on a commercial license.",
      bizCtaBtn: "Contact us for a commercial license ↓",
      bizDefaultSubject: "Commercial license inquiry",
      trustEyebrow: "THIRD-PARTY SCANS & OPEN SOURCE",
      trustTitle: "Verified security you can inspect yourself",
      trustSub: "Vaultiq's full source code is public on GitHub and continuously scanned by independent automated security tools — click any report below to verify the live results:",
      tr1Badge: "Grade A • 0 issues",
      tr1Title: "SonarCloud Security Analysis",
      tr1Desc: "Independent static analysis across the entire codebase: Security A, Reliability A, and Maintainability A with 0 vulnerabilities and 0 bugs.",
      tr1Link: "View report on SonarCloud →",
      tr2Badge: "Passing • 37/37 tests",
      tr2Title: "GitHub CodeQL & Crypto Tests",
      tr2Desc: "Every update is built from source on GitHub's servers with CodeQL security scanning (C# & JS) plus 37 automated cryptography and sync tests.",
      tr2Link: "View runs on GitHub Actions →",
      tr3Badge: "Public Source & SHA-256",
      tr3Title: "Full Source, SECURITY.md & Checksums",
      tr3Desc: "Inspect Argon2id, AES-256-GCM, Cold Key, and NativeHost yourself on GitHub and verify release binaries with SHA-256 checksums.",
      tr3Link: "Read SECURITY.md on GitHub →",
      tr4Badge: "Store Certified",
      tr4Title: "Approved on Microsoft Store & Edge",
      tr4Desc: "Both the Windows app (v1.4.0 in Store, v1.5.0 releasing) and the browser extension passed Microsoft's store certification and security review.",
      tr4Link: "Open Microsoft Store →",
      supportEmailBtn: "Send support via Email",
      supportNeedTitle: "Please enter at least a subject for your support request.",
      fbEyebrow: "FEEDBACK & IDEAS",
      fbTitle: "Request a new Vaultiq feature",
      fbSub: "Missing something or have an idea? Send your suggestion via email or GitHub — no vault data is ever attached.",
      fbTypeFeature: "New feature",
      fbTypeDesign: "Design / UX",
      fbTypeBug: "Bug report",
      fbTitlePh: "Title of your idea...",
      fbBodyPh: "Describe how the feature should work...",
      fbSendDirect: "Send directly",
      fbSendEmail: "Send via Email",
      fbSendGitHub: "Open on GitHub",
      fbNeedTitle: "Please enter at least a title for your idea.",
      fbSentDirectOk: "Thank you! Your request has been sent."
    }
  };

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

  function applyLanguage() {
    document.documentElement.lang = lang;
    const langBtn = document.getElementById("langToggle");
    if (langBtn) langBtn.textContent = lang === "sv" ? "SV / EN" : "EN / SV";

    const strings = dict[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (strings[key]) {
        el.textContent = strings[key];
      }
    });

    const fbTitle = document.getElementById("fbTitleInput");
    const fbBody = document.getElementById("fbBodyInput");
    if (fbTitle) fbTitle.placeholder = strings.fbTitlePh;
    if (fbBody) fbBody.placeholder = strings.fbBodyPh;

    const supTitle = document.getElementById("supportTitleInput");
    const supBody = document.getElementById("supportBodyInput");
    const supReply = document.getElementById("supportReplyEmailInput");
    if (supTitle) supTitle.placeholder = strings.supportTitlePh;
    if (supBody) supBody.placeholder = strings.supportBodyPh;
    if (supReply) supReply.placeholder = strings.supportReplyPh;
    updateAmounts();
  }

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      lang = lang === "sv" ? "en" : "sv";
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
      if (toast) toast.textContent = dict[lang].fbNeedTitle;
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
        titleEl.value = dict[lang].bizDefaultSubject;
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
        if (toast) toast.textContent = dict[lang].supportNeedTitle;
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
        if (toast) toast.textContent = dict[lang].supportNeedTitle;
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
          if (toast) toast.textContent = dict[lang].supportSentDirectOk;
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
          if (toast) toast.textContent = dict[lang].fbSentDirectOk;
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
