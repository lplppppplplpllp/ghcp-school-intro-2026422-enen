const STORAGE_KEY = "kamiyama-preferred-lang";
const SUPPORTED_LANGS = new Set(["ja", "en"]);

function normalizeLang(input) {
  if (!input) {
    return null;
  }
  const value = String(input).toLowerCase().trim();
  const shortCode = value.slice(0, 2);
  return SUPPORTED_LANGS.has(shortCode) ? shortCode : null;
}

function getNestedValue(source, path) {
  return path.split(".").reduce((current, key) => {
    if (current && Object.prototype.hasOwnProperty.call(current, key)) {
      return current[key];
    }
    return undefined;
  }, source);
}

function detectPathLang() {
  const segments = window.location.pathname
    .split("/")
    .filter(Boolean)
    .map((segment) => segment.toLowerCase());

  return segments.includes("en") ? "en" : null;
}

function detectInitialLang() {
  const url = new URL(window.location.href);
  const queryLang = normalizeLang(url.searchParams.get("lang"));
  const pathLang = detectPathLang();
  const docLang = normalizeLang(document.documentElement.lang);

  let storedLang = null;
  try {
    storedLang = normalizeLang(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    storedLang = null;
  }

  return queryLang || pathLang || storedLang || docLang || "ja";
}

function buildPathForLang(lang) {
  const currentSegments = window.location.pathname
    .split("/")
    .filter(Boolean)
    .filter((segment) => {
      const lower = segment.toLowerCase();
      return lower !== "index.html" && lower !== "en";
    });

  if (lang === "en") {
    currentSegments.push("en");
  }

  const prefix = currentSegments.join("/");
  return prefix ? `/${prefix}/` : "/";
}

function applyTranslations(dictionary) {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (!key) {
      return;
    }

    const translated = getNestedValue(dictionary, key);
    if (typeof translated === "string") {
      element.textContent = translated;
    }
  });

  document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
    const instructions = element
      .getAttribute("data-i18n-attr")
      .split(";")
      .map((entry) => entry.trim())
      .filter(Boolean);

    instructions.forEach((instruction) => {
      const [attrNameRaw, keyRaw] = instruction.split(":");
      const attrName = attrNameRaw ? attrNameRaw.trim() : "";
      const key = keyRaw ? keyRaw.trim() : "";

      if (!attrName || !key) {
        return;
      }

      const translated = getNestedValue(dictionary, key);
      if (typeof translated === "string") {
        element.setAttribute(attrName, translated);
      }
    });
  });
}

async function loadDictionary(lang) {
  const dictionaryUrl = new URL(`./data/${lang}.json`, import.meta.url);
  const response = await fetch(dictionaryUrl);

  if (!response.ok) {
    throw new Error(`Failed to load dictionary: ${lang}`);
  }

  return response.json();
}

function setupLanguageSwitch(currentLang) {
  const controls = Array.from(document.querySelectorAll("[data-lang-switch]"));
  controls.forEach((control) => {
    const targetLang = normalizeLang(control.getAttribute("data-lang-switch"));
    if (!targetLang) {
      return;
    }

    const targetPath = buildPathForLang(targetLang);
    const targetSearch = `?lang=${targetLang}`;
    const targetHash = window.location.hash || "";
    const targetUrl = `${targetPath}${targetSearch}${targetHash}`;

    control.classList.toggle("is-active", targetLang === currentLang);
    control.setAttribute("aria-pressed", targetLang === currentLang ? "true" : "false");

    if (control instanceof HTMLAnchorElement) {
      control.href = targetUrl;
    }

    control.addEventListener("click", (event) => {
      event.preventDefault();
      try {
        window.localStorage.setItem(STORAGE_KEY, targetLang);
      } catch {
        // Ignore localStorage errors in restricted browsing contexts.
      }
      window.location.href = targetUrl;
    });
  });
}

async function initializeI18n() {
  let lang = detectInitialLang();
  let dictionary;

  try {
    dictionary = await loadDictionary(lang);
  } catch {
    lang = "ja";
    dictionary = await loadDictionary(lang);
  }

  document.documentElement.lang = lang;
  document.body.setAttribute("data-lang", lang);

  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore localStorage errors in restricted browsing contexts.
  }

  applyTranslations(dictionary);
  setupLanguageSwitch(lang);
  document.dispatchEvent(new CustomEvent("i18n:applied", { detail: { lang } }));
}

initializeI18n();
