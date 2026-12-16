(function () {
  const cfg = window.VAULTIQ_SUPPORT_CONFIG || {};
  let lang = (navigator.language || "sv").toLowerCase().startsWith("sv") ? "sv" : "en";
  let selectedAmount = 100;

  const dict = {
    sv: {
      navRoadmap: "Pågår nu",
      navDonate: "Stöd Vaultiq",
      navFeedback: "Önska funktion",
      navFeatures: "Säkerhet",
      navPrivacy: "Integritetspolicy",
      heroBadge: "100 % lokalt • Reklamfritt • Zero-Knowledge",
      heroTitle1: "Håll dina lösenord",
      heroTitle2: "helt i dina egna händer.",
      heroSub: "Vaultiq är byggt för att vara fritt från molnkonto, spårning och abonnemang. Om du uppskattar appen får du gärna lämna ett frivilligt bidrag för fortsatt underhåll, säkerhetsuppdateringar och nya funktioner.",
      heroDownloadCta: "Ladda ner (Windows & Android)",
      heroStoreCta: "Microsoft Store",
      heroDonateCta: "Stöd utvecklingen",
      heroPrivacyCta: "Läs integritetspolicyn",
      rmEyebrow: "TRANSPARENT UTVECKLING",
      rmTitle: "Detta arbetar vi på just nu",
      rmSub: "Aktuell ute nu är v1.0/v1.1. Nedan ser du funktionerna som färdigställs och testas inför nästa samlade uppdatering!",
      rm1Badge: "Testas nu • Nästa release",
      rm1Title: "Anonym Dataläckekontroll",
      rm1Desc: "Valfri kontroll mot läckta lösenord via k-Anonymity (lösenordet lämnar aldrig din enhet) inför kommande storuppdatering.",
      rm2Badge: "Färdigkodat • Nästa release",
      rm2Title: "Chrome/Edge-tillägg & Snabbsök",
      rm2Desc: "Webbläsartillägg för autofyll via lokal krypterad brygga, Windows systemfält och snabbgenvägen Ctrl+Shift+V.",
      rm3Badge: "Färdigkodat • Nästa release",
      rm3Title: "Betalkort, Anteckningar & Skärmskydd",
      rm3Desc: "Krypterade betalkort och säkra anteckningar, återställning av lösenordshistorik och skärmdumpsskydd på Windows & Android.",
      donateEyebrow: "FRIVILLIGT STÖD",
      donateTitle: "Bjud på en kaffe eller stötta underhållet",
      donateSub: "Alla funktioner i Vaultiq är alltid gratis. Ditt bidrag går direkt till utveckling, testning och nya uppdateringar.",
      tierCoffee: "Kaffe",
      tierMaintain: "Underhåll",
      tierSupporter: "Supporter",
      tierCustomTitle: "Valfritt",
      tierCustomSub: "Eget belopp",
      intlTitle: "Kort, PayPal & Buy Me a Coffee",
      intlTag: "Globalt",
      intlDesc: "Välj det alternativ som passar dig bäst:",
      cardBtn: "Betala med kort",
      whyEyebrow: "VARFÖR VAULTIQ",
      whyTitle: "Byggt för säkerhet, inte prenumerationer",
      whySub: "Ditt stöd hjälper till att hålla Vaultiq uppdaterat för Windows och Android utan att behöva låsa funktioner bakom betalväggar.",
      f1Title: "Argon2id + AES-256-GCM",
      f1Desc: "Allt sparas krypterat i en samlad fil på din egen enhet. Huvudlösenordet lagras aldrig.",
      f2Title: "Lokal Wi-Fi-synk utan moln",
      f2Desc: "Synka direkt mellan dator och mobil med engångs-PIN och krypterad anslutning.",
      f3Title: "Google Authenticator & Biometri",
      f3Desc: "Stöd för Windows Hello, Android-fingeravtryck, Autofyll samt inbyggd 2FA-generator.",
      f4Title: "Zero Telemetry",
      f4Desc: "Ingen analys, inga annonser och ingen konto-registrering krävs.",
      fbEyebrow: "FEEDBACK & IDÉER",
      fbTitle: "Önska en ny funktion till Vaultiq",
      fbSub: "Saknar du något eller har du ett förslag? Skicka in din idé direkt via e-post eller GitHub.",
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
      navRoadmap: "Roadmap",
      navDonate: "Support Vaultiq",
      navFeedback: "Request Feature",
      navFeatures: "Security",
      navPrivacy: "Privacy Policy",
      heroBadge: "100% Local • Ad-Free • Zero-Knowledge",
      heroTitle1: "Keep your passwords",
      heroTitle2: "truly in your own hands.",
      heroSub: "Vaultiq is built to stay free from cloud lock-in, tracking, and subscriptions. If you enjoy using it, consider leaving a voluntary tip to support ongoing maintenance and updates.",
      heroDownloadCta: "Download (Windows & Android)",
      heroStoreCta: "Microsoft Store",
      heroDonateCta: "Support development",
      heroPrivacyCta: "Read Privacy Policy",
      rmEyebrow: "ACTIVE DEVELOPMENT",
      rmTitle: "What we are working on right now",
      rmSub: "Currently live is v1.0/v1.1. Below are the features being finalized and tested for our upcoming major update!",
      rm1Badge: "In testing • Next release",
      rm1Title: "Anonymous Breach Check",
      rm1Desc: "Optional k-Anonymity leaked-password check (your password never leaves your device), coming in the next update.",
      rm2Badge: "Code complete • Next release",
      rm2Title: "Chrome/Edge Extension & Quick Search",
      rm2Desc: "Browser autofill extension via an encrypted local bridge, Windows system tray mode, and global Ctrl+Shift+V hotkey.",
      rm3Badge: "Code complete • Next release",
      rm3Title: "Cards, Notes & Screen Protection",
      rm3Desc: "Encrypted payment cards and secure notes, one-click password history restore, and screenshot protection on Windows & Android.",
      donateEyebrow: "VOLUNTARY SUPPORT",
      donateTitle: "Buy a coffee or support maintenance",
      donateSub: "Every feature in Vaultiq is free forever. Your tip directly supports maintenance, security testing, and updates.",
      tierCoffee: "Coffee",
      tierMaintain: "Maintenance",
      tierSupporter: "Supporter",
      tierCustomTitle: "Custom",
      tierCustomSub: "Any amount",
      intlTitle: "Card, PayPal & Buy Me a Coffee",
      intlTag: "Worldwide",
      intlDesc: "Pick the option that works best for you:",
      cardBtn: "Pay by card",
      whyEyebrow: "WHY VAULTIQ",
      whyTitle: "Built for security, not subscriptions",
      whySub: "Your support keeps Vaultiq maintained on Windows and Android without locking features behind paywalls.",
      f1Title: "Argon2id + AES-256-GCM",
      f1Desc: "Everything stays encrypted in one local file on your device. Your master password is never saved.",
      f2Title: "Cloud-Free Local Wi-Fi Sync",
      f2Desc: "Sync directly between PC and phone over AES-256-GCM encrypted Wi-Fi with a one-time PIN.",
      f3Title: "Google Authenticator & Biometrics",
      f3Desc: "Supports Windows Hello, Android Fingerprint, Android Autofill, and built-in 2FA codes.",
      f4Title: "Zero Telemetry",
      f4Desc: "No analytics, no ads, and no account sign-up required.",
      fbEyebrow: "FEEDBACK & IDEAS",
      fbTitle: "Request a new Vaultiq feature",
      fbSub: "Missing something or have an idea? Send your suggestion via email or GitHub.",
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

    if (cfg.formspreeEndpoint) {
      document.getElementById("fbFormspreeBtn").style.display = "inline-flex";
    }
    if (!cfg.featureRequestEmail) {
      document.getElementById("fbEmailBtn").style.display = "none";
    }
    if (!cfg.gitHubIssuesNewUrl) {
      document.getElementById("fbGitHubBtn").style.display = "none";
    }
  }

  function updateAmounts() {
    const pills = document.querySelectorAll(".amount-pill");
    pills.forEach((pill) => {
      const val = lang === "sv" ? pill.dataset.sek : pill.dataset.usd;
      if (val && val !== "custom") {
        const sub = pill.querySelector("span");
        const labelText = lang === "sv" ? `${val} kr` : `$${val}`;
        pill.childNodes[0].nodeValue = labelText + " ";
        if (pill.classList.contains("active")) {
          selectedAmount = val;
        }
        if (sub) {
          // keep translated span
        }
      }
    });

    const amountTag = document.getElementById("selectedAmountTag");
    if (amountTag) {
      const customVal = document.getElementById("customAmountInput").value;
      const shown = selectedAmount === "custom" ? (customVal || "?") : selectedAmount;
      amountTag.textContent = lang === "sv" ? `${shown} kr` : `$${shown}`;
    }
  }

  function applyLanguage() {
    document.documentElement.lang = lang;
    document.getElementById("langToggle").textContent = lang === "sv" ? "SV / EN" : "EN / SV";
    const strings = dict[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (strings[key]) {
        el.textContent = strings[key];
      }
    });
    document.getElementById("fbTitleInput").placeholder = strings.fbTitlePh;
    document.getElementById("fbBodyInput").placeholder = strings.fbBodyPh;
    updateAmounts();
  }

  document.getElementById("langToggle").addEventListener("click", () => {
    lang = lang === "sv" ? "en" : "sv";
    applyLanguage();
  });

  document.querySelectorAll(".amount-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".amount-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      const val = lang === "sv" ? pill.dataset.sek : pill.dataset.usd;
      const customRow = document.getElementById("customAmountRow");
      if (val === "custom") {
        selectedAmount = "custom";
        customRow.style.display = "flex";
        document.getElementById("customAmountInput").focus();
      } else {
        selectedAmount = val;
        customRow.style.display = "none";
      }
      updateAmounts();
    });
  });

  document.getElementById("customAmountInput").addEventListener("input", updateAmounts);

  function readFeedback() {
    const title = (document.getElementById("fbTitleInput").value || "").trim();
    const type = document.getElementById("fbTypeSelect").value;
    const body = (document.getElementById("fbBodyInput").value || "").trim();
    const toast = document.getElementById("fbToast");
    if (!title) {
      toast.textContent = dict[lang].fbNeedTitle;
      return null;
    }
    toast.textContent = "";
    return { title: `[${type}] ${title}`, body };
  }

  document.getElementById("fbEmailBtn").addEventListener("click", () => {
    const fb = readFeedback();
    if (!fb || !cfg.featureRequestEmail) return;
    const url = `mailto:${cfg.featureRequestEmail}?subject=${encodeURIComponent("[Vaultiq] " + fb.title)}&body=${encodeURIComponent(fb.body)}`;
    window.location.href = url;
  });

  document.getElementById("fbGitHubBtn").addEventListener("click", () => {
    const fb = readFeedback();
    if (!fb || !cfg.gitHubIssuesNewUrl) return;
    const sep = cfg.gitHubIssuesNewUrl.includes("?") ? "&" : "?";
    const url = `${cfg.gitHubIssuesNewUrl}${sep}title=${encodeURIComponent(fb.title)}&body=${encodeURIComponent(fb.body)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });

  document.getElementById("fbFormspreeBtn").addEventListener("click", async () => {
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
        toast.textContent = dict[lang].fbSentDirectOk;
      }
    } catch {
      toast.textContent = "Network error.";
    }
  });

  document.getElementById("yearNow").textContent = String(new Date().getFullYear());
  applyConfig();
  applyLanguage();
})();
