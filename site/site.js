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

  function superscript(value) {
    const digits = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
    return String(value).split("").map((character) => digits[character] || character).join("");
  }

  function formatP(value, language) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return "—";
    const locale = language || currentLanguage();
    if (numeric > 0 && numeric < 0.001) {
      const exponent = Math.floor(Math.log10(numeric));
      const mantissa = numeric / Math.pow(10, exponent);
      const formattedMantissa = new Intl.NumberFormat(locale, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(mantissa);
      return locale === "pt-BR"
        ? formattedMantissa + " × 10" + superscript(exponent)
        : formattedMantissa + " × 10^" + exponent;
    }
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: 6,
      maximumFractionDigits: 6
    }).format(numeric);
  }

  function formatDate(value, language) {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    const parts = new Intl.DateTimeFormat(language || currentLanguage(), {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC"
    }).formatToParts(date);
    const part = (type) => parts.find((item) => item.type === type)?.value || "";
    return language === "en-US"
      ? part("month") + " " + part("day") + ", " + part("year")
      : part("day") + " " + part("month") + " " + part("year");
  }

  function renderTemplate(key, copy, language) {
    const d = data();
    const preD1 = Number(d.pre_d1) || 0;
    const losses = Number(d.losses) || 0;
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
      preD1: formatNumber(preD1, 0, language),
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
      gains: formatNumber(d.gains, 0, language),
      losses: formatNumber(d.losses, 0, language),
      bothD1: formatNumber(Math.max(0, preD1 - losses), 0, language),
      mcnemar: formatP(d.mcnemar_p, language),
      wilcoxon: formatP(d.wilcoxon_p, language)
    };
    if (key === "selection-manifest") {
      key = d.selection_audit_available ? "selection-manifest-available" : "selection-manifest-pending";
    }
    const template = copy.templates[key] || copy[key] || "";
    return template.replace(/\{([A-Za-z][A-Za-z0-9]*)\}/g, (match, name) => values[name] ?? match);
  }

  function setBarWidth(bar, value, maximum) {
    if (!bar) return;
    const ratio = maximum > 0 ? Math.max(0, Math.min(1, Number(value) / maximum)) : 0;
    bar.style.setProperty("--bar-width", String(ratio * 100) + "%");
  }

  function readCriteriaRows() {
    const d = data();
    if (Array.isArray(d.criteria) && d.criteria.length) return d.criteria;

    return [...document.querySelectorAll("[data-criteria-table] tbody tr")].map((row) => ({
      code: row.cells[0]?.textContent.trim() || "",
      pre: Number(row.cells[1]?.textContent.trim()),
      post: Number(row.cells[2]?.textContent.trim())
    })).filter((row) => row.code && Number.isFinite(row.pre) && Number.isFinite(row.post));
  }

  function renderCriteriaChart(copy, language) {
    const container = document.querySelector("[data-chart-criteria]");
    if (!container) return;

    const criteria = readCriteriaRows();
    const labels = copy.criteriaNames || {};
    const maximum = Math.max(1, ...criteria.flatMap((item) => [Number(item.pre) || 0, Number(item.post) || 0]));
    const preDate = formatDate(data().pre_until, language);
    const postDate = formatDate(data().post_until, language);
    container.replaceChildren();

    criteria.forEach((item) => {
      const code = String(item.code || "").trim().toUpperCase();
      const pre = Number(item.pre) || 0;
      const post = Number(item.post) || 0;
      const labelText = labels[code] || code;

      const row = document.createElement("div");
      row.className = "research-criteria-row";
      row.setAttribute("role", "listitem");
      row.setAttribute("aria-label", labelText + ": " + formatNumber(pre, 0, language) + " " + preDate + "; " + formatNumber(post, 0, language) + " " + postDate);

      const label = document.createElement("span");
      label.className = "research-criterion-label";
      label.textContent = labelText;

      const bars = document.createElement("span");
      bars.className = "research-criterion-bars";
      bars.setAttribute("aria-hidden", "true");

      const preBar = document.createElement("i");
      preBar.className = "research-bar research-bar--pre";
      setBarWidth(preBar, pre, maximum);

      const postBar = document.createElement("i");
      postBar.className = "research-bar research-bar--post";
      setBarWidth(postBar, post, maximum);

      const values = document.createElement("span");
      values.className = "research-criterion-values";
      values.textContent = formatNumber(pre, 0, language) + " / " + formatNumber(post, 0, language);

      bars.append(preBar, postBar);
      row.append(label, bars, values);
      container.append(row);
    });
  }

  function renderCharts(copy, language) {
    const d = data();
    const pairs = Number(d.complete_pairs) || 0;
    const preD1 = Number(d.pre_d1) || 0;
    const postD1 = Number(d.post_d1) || 0;
    const unchanged = Number(d.unchanged) || 0;
    const increased = Number(d.increased) || 0;
    const decreased = Number(d.decreased) || 0;

    const d1Maximum = Math.max(preD1, postD1);
    setBarWidth(document.querySelector('[data-chart-bar="d1-pre"]'), preD1, d1Maximum);
    setBarWidth(document.querySelector('[data-chart-bar="d1-post"]'), postD1, d1Maximum);

    const scoreMaximum = Math.max(unchanged, increased, decreased);
    setBarWidth(document.querySelector('[data-chart-bar="score-unchanged"]'), unchanged, scoreMaximum);
    setBarWidth(document.querySelector('[data-chart-bar="score-increased"]'), increased, scoreMaximum);
    setBarWidth(document.querySelector('[data-chart-bar="score-decreased"]'), decreased, scoreMaximum);

    document.querySelectorAll("[data-score-value]").forEach((element) => {
      const key = element.dataset.scoreValue;
      const count = key === "unchanged" ? unchanged : key === "increased" ? increased : decreased;
      const share = pairs > 0 ? count / pairs : 0;
      element.textContent = formatNumber(count, 0, language) + " · " + formatPercent(share, language);
    });

    renderCriteriaChart(copy, language);
  }

  function applyCopy(copy, language) {
    document.documentElement.lang = language;
    document.title = copy.title;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = copy[element.dataset.i18n];
      if (element.dataset.i18n === "heroTitle" && value) {
        const separator = value.indexOf(":");
        if (separator >= 0) {
          const subtitle = document.createElement("span");
          subtitle.className = "hero-subtitle";
          subtitle.textContent = value.slice(separator + 1).trim();
          element.replaceChildren(document.createTextNode(value.slice(0, separator + 1) + " "), subtitle);
        } else {
          element.textContent = value;
        }
      } else if (value) element.innerHTML = value;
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

    renderBrand(copy.brandTitle);

    const navCopy = {
      inicio: "navHome",
      pergunta: "navQuestion",
      metodo: "navMethodology",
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

    renderCharts(copy, language);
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

  function renderBrand(subtitle) {
    const brand = document.querySelector("#quarto-header .navbar-brand");
    if (!brand) return;
    const image = document.createElement("img");
    image.src = new URL("site/diego-brand.webp", document.baseURI).href;
    image.alt = "";
    image.width = 48;
    image.height = 48;
    const copy = document.createElement("span");
    copy.className = "research-brand-copy";
    const name = document.createElement("span");
    name.className = "research-brand-name";
    name.textContent = "Diego Pereira do Nascimento";
    const role = document.createElement("span");
    role.className = "research-brand-role";
    role.textContent = subtitle;
    copy.append(name, role);
    brand.replaceChildren(image, copy);
    brand.href = "#inicio";
    brand.setAttribute("aria-label", name.textContent + " · " + subtitle);
  }

  async function init() {
    renderBrand("Pesquisa sobre privacidade em IA/ML");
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
