(() => {
  "use strict";

  const LANGUAGE_KEY = "privacy-site-language";
  const THEME_KEY = "privacy-site-theme";
  const LANGUAGES = ["pt-BR", "en-US"];
  const THEMES = ["auto", "light", "dark"];
  const locales = new Map();
  const localeRequests = new Map();

  const data = () => window.privacySiteData || {};

  function currentLanguage() {
    return document.documentElement.lang === "en-US" ? "en-US" : "pt-BR";
  }

  function preferredLanguage() {
    try {
      const saved = localStorage.getItem(LANGUAGE_KEY);
      if (LANGUAGES.includes(saved)) return saved;
    } catch {}
    return (navigator.language || "").toLowerCase().startsWith("en") ? "en-US" : "pt-BR";
  }

  function systemTheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function preferredTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (THEMES.includes(saved)) return saved;
    } catch {}
    return "auto";
  }

  function resolvedTheme(preference) {
    return preference === "auto" ? systemTheme() : preference;
  }

  function loadLocale(language) {
    if (locales.has(language)) return Promise.resolve(locales.get(language));
    if (!localeRequests.has(language)) {
      const url = new URL("site/locales/" + language + ".json", document.baseURI);
      localeRequests.set(language, fetch(url).then((response) => {
        if (!response.ok) throw new Error("Falha ao carregar " + language + ": HTTP " + response.status);
        return response.json();
      }).then((copy) => {
        locales.set(language, copy);
        return copy;
      }));
    }
    return localeRequests.get(language);
  }

  function formatNumber(value, digits, language) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return "—";
    return new Intl.NumberFormat(language || currentLanguage(), {
      minimumFractionDigits: digits || 0,
      maximumFractionDigits: digits || 0
    }).format(numeric);
  }

  function formatPercent(value, language) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return "—";
    return new Intl.NumberFormat(language || currentLanguage(), {
      style: "percent",
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(numeric);
  }

  function formatP(value, language) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return "—";
    if (numeric > 0 && numeric < 0.001) {
      return new Intl.NumberFormat(language || currentLanguage(), {
        notation: "scientific",
        maximumSignificantDigits: 3
      }).format(numeric);
    }
    return new Intl.NumberFormat(language || currentLanguage(), {
      minimumFractionDigits: 6,
      maximumFractionDigits: 6
    }).format(numeric);
  }

  function formatDate(value, language) {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    return new Intl.DateTimeFormat(language || currentLanguage(), {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC"
    }).format(date);
  }

  function renderTemplate(key, copy, language) {
    const d = data();
    const values = {
      topics: formatNumber(d.topic_count, 0, language),
      manifestUrl: d.selection_audit_url || "",
      searchLimit: formatNumber(d.search_limit, 0, language),
      stars: formatNumber(d.min_stars, 0, language),
      issues: formatNumber(d.min_issues, 0, language),
      activityMonths: formatNumber(d.min_activity_months, 0, language),
      alpha: formatNumber(d.alpha, 2, language),
      selected: formatNumber(d.selected_repositories, 0, language),
      excluded: formatNumber(d.excluded_repositories, 0, language),
      preD1: formatNumber(d.pre_d1, 0, language),
      postD1: formatNumber(d.post_d1, 0, language),
      preProportion: formatPercent(d.pre_proportion, language),
      postProportion: formatPercent(d.post_proportion, language),
      pairs: formatNumber(d.complete_pairs, 0, language),
      preDate: formatDate(d.pre_until, language),
      postDate: formatDate(d.post_until, language),
      gdprDate: formatDate(d.gdpr_date, language),
      preScore: formatNumber(d.pre_score, 3, language),
      postScore: formatNumber(d.post_score, 3, language),
      preMedian: formatNumber(d.pre_median, 3, language),
      postMedian: formatNumber(d.post_median, 3, language),
      increased: formatNumber(d.increased, 0, language),
      decreased: formatNumber(d.decreased, 0, language),
      unchanged: formatNumber(d.unchanged, 0, language),
      mcnemar: formatP(d.mcnemar_p, language),
      wilcoxon: formatP(d.wilcoxon_p, language)
    };
    if (key === "selection-manifest") {
      key = d.selection_audit_available ? "selection-manifest-available" : "selection-manifest-pending";
    }
    const template = copy.templates[key] || copy[key] || "";
    return template.replace(/\{([A-Za-z][A-Za-z0-9]*)\}/g, (match, name) => values[name] ?? match);
  }

  function applyCopy(copy, language) {
    document.documentElement.lang = language;
    document.title = copy.title;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = copy[element.dataset.i18n];
      if (value) element.innerHTML = value;
    });

    document.querySelectorAll("[data-i18n-template]").forEach((element) => {
      element.innerHTML = renderTemplate(element.dataset.i18nTemplate, copy, language);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
      const value = copy[element.dataset.i18nAlt];
      if (value) element.setAttribute("alt", value);
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      const value = copy[element.dataset.i18nAriaLabel];
      if (value) element.setAttribute("aria-label", value);
    });

    document.documentElement.style.setProperty("--brand-tagline", JSON.stringify(copy.brandTagline));
    const brand = document.querySelector("#quarto-header .navbar-brand");
    if (brand) {
      brand.textContent = copy.brandTitle;
      brand.href = "#inicio";
      brand.setAttribute("aria-label", copy.brandTitle);
    }

    const navCopy = {
      inicio: "navHome",
      pergunta: "navQuestion",
      metodologia: "navMethodology",
      resultados: "navResults",
      limites: "navLimits",
      "dados-e-reproducao": "navDataReproduction",
      fontes: "navSources"
    };
    document.querySelectorAll("#quarto-header .navbar-nav .nav-link").forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (href.includes("github.com")) {
        link.setAttribute("aria-label", copy.navGithub);
        link.setAttribute("title", copy.navGithub);
        return;
      }
      const fragment = href.includes("#") ? href.slice(href.lastIndexOf("#") + 1) : "";
      const key = navCopy[fragment];
      if (key && copy[key]) link.textContent = copy[key];
    });

    document.querySelectorAll(".nav-footer-left").forEach((element) => {
      element.textContent = copy.footerLeft;
    });
    document.querySelectorAll(".nav-footer-right").forEach((element) => {
      element.textContent = copy.footerRight;
    });

    document.querySelectorAll("table caption, table th, table td:first-child").forEach((element) => {
      const key = element.dataset.i18nKey || element.textContent.trim();
      element.dataset.i18nKey = key;
      if (copy.tableLabels && copy.tableLabels[key]) element.textContent = copy.tableLabels[key];
    });

    const pValues = {
      "p exato de McNemar bicaudal": data().mcnemar_p,
      "p exato de Wilcoxon bicaudal": data().wilcoxon_p
    };
    document.querySelectorAll("table tbody tr").forEach((row) => {
      const value = pValues[row.cells[0]?.dataset.i18nKey];
      if (value !== undefined && row.cells.length > 1) {
        row.cells[row.cells.length - 1].textContent = formatP(value, language);
      }
    });

    document.querySelectorAll("[data-language-choice]").forEach((button) => {
      const choice = button.dataset.languageChoice;
      button.classList.toggle("is-active", choice === language);
      button.setAttribute("aria-pressed", String(choice === language));
      button.setAttribute("aria-label", copy.languageButton.replace("{language}", copy.languageNames[choice]));
      button.setAttribute("title", copy.languageNames[choice]);
    });

    const controls = document.querySelector(".site-controls");
    if (controls) {
      controls.setAttribute("aria-label", copy.controlGroup);
      const label = controls.querySelector("[data-control-label='language']");
      if (label) label.textContent = copy.languageLabel;
    }
  }

  function themeLabel(preference, copy) {
    const theme = preference === "auto" ? copy.themeAuto : preference === "light" ? copy.themeLight : copy.themeDark;
    return copy.themeButton.replace("{theme}", theme);
  }

  function applyTheme(preference, persist) {
    const theme = resolvedTheme(preference);
    document.documentElement.dataset.themePreference = preference;
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    const button = document.querySelector("[data-theme-toggle]");
    const copy = locales.get(currentLanguage()) || locales.get("pt-BR");
    if (button) {
      button.textContent = theme === "dark" ? "☾" : "☀";
      if (copy) {
        button.setAttribute("aria-label", themeLabel(preference, copy));
        button.setAttribute("title", themeLabel(preference, copy));
      }
      button.dataset.themePreference = preference;
    }
    if (persist !== false) {
      try { localStorage.setItem(THEME_KEY, preference); } catch {}
    }
  }

  async function applyLanguage(language, persist) {
    const next = LANGUAGES.includes(language) ? language : "pt-BR";
    const copy = await loadLocale(next);
    applyCopy(copy, next);
    applyTheme(document.documentElement.dataset.themePreference || preferredTheme(), false);
    if (persist !== false) {
      try { localStorage.setItem(LANGUAGE_KEY, next); } catch {}
    }
  }

  function addControls() {
    if (document.querySelector(".site-controls")) return;
    const host = document.querySelector("#quarto-header .quarto-navbar-tools") ||
      document.querySelector("#quarto-header .navbar-collapse");
    if (!host) return;
    const controls = document.createElement("div");
    controls.className = "site-controls";
    controls.setAttribute("role", "group");
    controls.innerHTML = [
      '<span class="site-control-label" data-control-label="language"></span>',
      '<button type="button" class="site-language" data-language-choice="pt-BR">PT</button>',
      '<button type="button" class="site-language" data-language-choice="en-US">EN</button>',
      '<button type="button" class="site-theme-toggle" data-theme-toggle>☀</button>'
    ].join("");
    host.appendChild(controls);
    controls.querySelectorAll("[data-language-choice]").forEach((button) => {
      button.addEventListener("click", () => { void applyLanguage(button.dataset.languageChoice); });
    });
    controls.querySelector("[data-theme-toggle]").addEventListener("click", () => {
      const current = document.documentElement.dataset.themePreference || "auto";
      const next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length];
      applyTheme(next);
    });
  }

  async function init() {
    const brand = document.querySelector("#quarto-header .navbar-brand");
    if (brand) brand.href = "#inicio";
    addControls();
    try {
      await applyLanguage(preferredLanguage(), false);
    } catch (error) {
      console.error("Não foi possível carregar o idioma selecionado.", error);
      if (currentLanguage() !== "pt-BR") {
        try { await applyLanguage("pt-BR", false); } catch (fallbackError) {
          console.error("Não foi possível carregar as traduções do site.", fallbackError);
        }
      }
    }
    const media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    if (media) media.addEventListener?.("change", () => {
      if ((document.documentElement.dataset.themePreference || "auto") === "auto") applyTheme("auto", false);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => { void init(); });
  } else {
    void init();
  }
})();
