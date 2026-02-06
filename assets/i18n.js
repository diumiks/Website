const SUPPORTED_LANGS = ["zh-Hans", "en", "de", "fr", "it", "ko"];

const LANG_LABELS = {
  "zh-Hans": "简体中文",
  en: "English",
  de: "Deutsch",
  fr: "Francais",
  it: "Italiano",
  ko: "한국어"
};

const STRINGS = {
  "zh-Hans": {
    brand: "节拍器+ 文档",
    homeTitle: "节拍器+ 官方文档",
    homeSubtitle: "面向 App Store 提交与用户访问的公开页面。你可以在此查看隐私政策与使用说明。",
    privacyCardTitle: "隐私政策",
    privacyCardDesc: "说明应用会访问哪些数据、如何使用，以及你的隐私选择。",
    guideCardTitle: "使用说明",
    guideCardDesc: "快速上手节拍器、校音器、标准频率与常见问题。",
    openDoc: "查看文档",
    backHome: "返回文档首页",
    privacyTitle: "隐私政策（节拍器+）",
    privacyIntro: "节拍器+（Metronome+）重视你的隐私。应用核心能力在设备本地运行，不要求注册账号。",
    effectiveDateLabel: "生效日期",
    updatedDateLabel: "最后更新",
    guideTitle: "使用说明（节拍器+）",
    guideIntro: "节拍器+ 是面向器乐与人声练习的节拍器与校音工具，强调响应速度与稳定反馈。",
    contactLabel: "联系邮箱",
    copyright: "2026 节拍器+"
  },
  en: {
    brand: "Metronome+ Docs",
    homeTitle: "Metronome+ Documentation",
    homeSubtitle: "Public pages for App Store submission and end users. Access the Privacy Policy and User Guide here.",
    privacyCardTitle: "Privacy Policy",
    privacyCardDesc: "What data the app accesses, how it is used, and your privacy choices.",
    guideCardTitle: "User Guide",
    guideCardDesc: "Quick start for metronome, tuner, standard pitch, and troubleshooting.",
    openDoc: "Open Document",
    backHome: "Back to Docs Home",
    privacyTitle: "Privacy Policy (Metronome+)",
    privacyIntro: "Metronome+ respects your privacy. Core features run on-device and no account registration is required.",
    effectiveDateLabel: "Effective Date",
    updatedDateLabel: "Last Updated",
    guideTitle: "User Guide (Metronome+)",
    guideIntro: "Metronome+ is a metronome and tuner for instruments and voice practice, focused on fast response and stable feedback.",
    contactLabel: "Contact",
    copyright: "2026 Metronome+"
  },
  de: {
    brand: "Metronome+ Doku",
    homeTitle: "Metronome+ Dokumentation",
    homeSubtitle: "Offentliche Seiten fur App-Store-Einreichung und Nutzerzugriff mit Datenschutzerklarung und Anleitung.",
    privacyCardTitle: "Datenschutz",
    privacyCardDesc: "Welche Daten verarbeitet werden und welche Wahlmoglichkeiten du hast.",
    guideCardTitle: "Anleitung",
    guideCardDesc: "Schnellstart fur Metronom, Tuner, Standardfrequenz und haufige Fragen.",
    openDoc: "Dokument offnen",
    backHome: "Zuruck zur Startseite",
    privacyTitle: "Datenschutzerklarung (Metronome+)",
    privacyIntro: "Metronome+ respektiert deine Privatsphare. Kernfunktionen laufen lokal auf dem Gerat, ohne Kontozwang.",
    effectiveDateLabel: "Gultig ab",
    updatedDateLabel: "Zuletzt aktualisiert",
    guideTitle: "Bedienungsanleitung (Metronome+)",
    guideIntro: "Metronome+ ist ein Metronom- und Tuner-Tool fur Instrumente und Gesang mit schneller Reaktion und stabiler Anzeige.",
    contactLabel: "Kontakt",
    copyright: "2026 Metronome+"
  },
  fr: {
    brand: "Docs Metronome+",
    homeTitle: "Documentation Metronome+",
    homeSubtitle: "Pages publiques pour la soumission App Store et les utilisateurs, avec politique de confidentialite et guide.",
    privacyCardTitle: "Politique de confidentialite",
    privacyCardDesc: "Quelles donnees sont traitees, pourquoi, et vos choix de confidentialite.",
    guideCardTitle: "Guide d'utilisation",
    guideCardDesc: "Demarrage rapide du metronome, accordeur, frequence standard et FAQ.",
    openDoc: "Ouvrir",
    backHome: "Retour a l'accueil",
    privacyTitle: "Politique de confidentialite (Metronome+)",
    privacyIntro: "Metronome+ respecte votre vie privee. Les fonctions principales s'executent localement, sans compte utilisateur.",
    effectiveDateLabel: "Date d'effet",
    updatedDateLabel: "Derniere mise a jour",
    guideTitle: "Guide d'utilisation (Metronome+)",
    guideIntro: "Metronome+ est un outil de metronome et d'accordeur pour instruments et voix, avec reactivite et stabilite.",
    contactLabel: "Contact",
    copyright: "2026 Metronome+"
  },
  it: {
    brand: "Documenti Metronome+",
    homeTitle: "Documentazione Metronome+",
    homeSubtitle: "Pagine pubbliche per invio su App Store e utenti finali con privacy policy e guida.",
    privacyCardTitle: "Informativa privacy",
    privacyCardDesc: "Quali dati usa l'app, per quali scopi, e le tue opzioni.",
    guideCardTitle: "Guida utente",
    guideCardDesc: "Avvio rapido per metronomo, accordatore, frequenza standard e FAQ.",
    openDoc: "Apri documento",
    backHome: "Torna alla home",
    privacyTitle: "Informativa privacy (Metronome+)",
    privacyIntro: "Metronome+ rispetta la tua privacy. Le funzioni principali lavorano in locale e non richiedono account.",
    effectiveDateLabel: "Data di entrata in vigore",
    updatedDateLabel: "Ultimo aggiornamento",
    guideTitle: "Guida utente (Metronome+)",
    guideIntro: "Metronome+ e un metronomo e accordatore per strumenti e voce, con risposta rapida e feedback stabile.",
    contactLabel: "Contatto",
    copyright: "2026 Metronome+"
  },
  ko: {
    brand: "Metronome+ 문서",
    homeTitle: "Metronome+ 문서",
    homeSubtitle: "App Store 제출과 사용자 안내를 위한 공개 문서 페이지입니다.",
    privacyCardTitle: "개인정보 처리방침",
    privacyCardDesc: "앱이 어떤 데이터를 다루는지와 사용 목적, 사용자 선택권을 안내합니다.",
    guideCardTitle: "사용 설명서",
    guideCardDesc: "메트로놈, 튜너, 기준 주파수, 자주 묻는 질문을 빠르게 확인할 수 있습니다.",
    openDoc: "문서 보기",
    backHome: "문서 홈으로",
    privacyTitle: "개인정보 처리방침 (Metronome+)",
    privacyIntro: "Metronome+는 사용자 개인정보를 존중합니다. 핵심 기능은 기기 내에서 동작하며 계정이 필요하지 않습니다.",
    effectiveDateLabel: "시행일",
    updatedDateLabel: "최종 수정일",
    guideTitle: "사용 설명서 (Metronome+)",
    guideIntro: "Metronome+는 악기와 보컬 연습을 위한 메트로놈/튜너 앱으로 빠른 반응과 안정적인 피드백을 제공합니다.",
    contactLabel: "문의",
    copyright: "2026 Metronome+"
  }
};

const PRIVACY_SECTIONS = {
  "zh-Hans": [
    {
      title: "1. 我们处理的数据",
      paragraphs: ["当前版本不要求注册账号，不会将个人身份信息上传到开发者服务器。"],
      list: ["麦克风音频（仅用于校音器实时分析）", "本地设置数据（如标准频率、移调、外观等）", "你主动发起反馈时的邮件内容"]
    },
    {
      title: "2. 数据用途",
      list: ["提供节拍器与校音器核心功能", "保存你的本地偏好设置", "在你主动联系时处理问题反馈"]
    },
    {
      title: "3. 权限说明",
      paragraphs: ["应用可能请求麦克风权限。拒绝后不会影响不依赖麦克风的功能。"]
    },
    {
      title: "4. 存储与共享",
      list: ["音频分析在本地完成", "设置数据保存在设备本地", "除非你主动使用系统邮件或商店链接，不会主动向第三方传输个人数据"]
    },
    {
      title: "5. 你的选择",
      list: ["可在系统设置中关闭麦克风权限", "可在应用内重置设置", "可通过卸载应用清除本地数据"]
    }
  ],
  en: [
    {
      title: "1. Data We Process",
      paragraphs: ["This app does not require account registration and does not upload personally identifiable information to developer servers."],
      list: ["Microphone audio (used only for real-time tuner analysis)", "Local preferences (standard pitch, transposition, appearance, etc.)", "Email content when you voluntarily send feedback"]
    },
    {
      title: "2. Purpose of Use",
      list: ["Provide metronome and tuner functionality", "Persist local app preferences", "Handle support requests you initiate"]
    },
    {
      title: "3. Permissions",
      paragraphs: ["The app may request microphone access. Denying it does not affect features that do not rely on microphone input."]
    },
    {
      title: "4. Storage and Sharing",
      list: ["Audio analysis runs on-device", "Settings are stored locally on your device", "No personal data is shared with third parties unless you explicitly use system actions such as email or App Store links"]
    },
    {
      title: "5. Your Choices",
      list: ["Disable microphone access in iOS Settings", "Reset app settings from within the app", "Uninstall the app to remove local data"]
    }
  ],
  de: [
    {
      title: "1. Verarbeitete Daten",
      paragraphs: ["Die App verlangt kein Konto und ubertragt keine personenbezogenen Identitatsdaten an Entwickler-Server."],
      list: ["Mikrofon-Audio nur fur Echtzeit-Stimmerkennung", "Lokale Einstellungen wie Standardfrequenz und Darstellung", "E-Mail-Inhalte bei freiwilligem Feedback"]
    },
    {
      title: "2. Verwendungszwecke",
      list: ["Bereitstellung von Metronom und Tuner", "Speicherung lokaler Praferenzen", "Bearbeitung von Anfragen bei Kontaktaufnahme"]
    },
    {
      title: "3. Berechtigungen",
      paragraphs: ["Die App kann Mikrofonzugriff anfragen. Eine Ablehnung beeintrachtigt Funktionen ohne Mikrofon nicht."]
    },
    {
      title: "4. Speicherung und Weitergabe",
      list: ["Audioanalyse erfolgt lokal", "Einstellungen werden lokal gespeichert", "Keine aktive Weitergabe an Dritte ohne deine direkte Aktion"]
    },
    {
      title: "5. Deine Optionen",
      list: ["Mikrofonzugriff in iOS-Einstellungen deaktivieren", "Einstellungen in der App zurucksetzen", "App deinstallieren, um lokale Daten zu entfernen"]
    }
  ],
  fr: [
    {
      title: "1. Donnees traitees",
      paragraphs: ["L'application ne demande pas de compte et ne transmet pas d'informations d'identification personnelle aux serveurs du developpeur."],
      list: ["Audio micro utilise uniquement pour l'analyse temps reel de l'accordeur", "Preferences locales comme frequence standard et apparence", "Contenu d'e-mail lorsque vous envoyez un retour"]
    },
    {
      title: "2. Finalites",
      list: ["Fournir les fonctions metronome et accordeur", "Conserver vos preferences locales", "Traiter les demandes que vous initiez"]
    },
    {
      title: "3. Autorisations",
      paragraphs: ["L'application peut demander l'acces au micro. Le refus n'affecte pas les fonctions sans micro."]
    },
    {
      title: "4. Stockage et partage",
      list: ["L'analyse audio est locale", "Les reglages sont stockes sur l'appareil", "Aucun partage actif avec des tiers sans action explicite de votre part"]
    },
    {
      title: "5. Vos choix",
      list: ["Desactiver l'acces micro dans iOS", "Reinitialiser les reglages dans l'application", "Desinstaller l'application pour supprimer les donnees locales"]
    }
  ],
  it: [
    {
      title: "1. Dati trattati",
      paragraphs: ["L'app non richiede account e non carica dati personali identificativi sui server dello sviluppatore."],
      list: ["Audio micro usato solo per l'analisi in tempo reale dell'accordatore", "Preferenze locali come frequenza standard e aspetto", "Contenuto email quando invii feedback volontariamente"]
    },
    {
      title: "2. Finalita",
      list: ["Fornire funzioni metronomo e accordatore", "Salvare preferenze locali", "Gestire richieste di supporto da te avviate"]
    },
    {
      title: "3. Permessi",
      paragraphs: ["L'app puo richiedere accesso al microfono. Il rifiuto non influisce sulle funzioni che non usano il microfono."]
    },
    {
      title: "4. Archiviazione e condivisione",
      list: ["Analisi audio eseguita sul dispositivo", "Impostazioni memorizzate localmente", "Nessuna condivisione attiva con terze parti senza tua azione esplicita"]
    },
    {
      title: "5. Scelte utente",
      list: ["Disattivare microfono nelle impostazioni iOS", "Reimpostare le preferenze nell'app", "Disinstallare l'app per eliminare i dati locali"]
    }
  ],
  ko: [
    {
      title: "1. 처리되는 데이터",
      paragraphs: ["이 앱은 계정 가입을 요구하지 않으며, 개인 식별 정보를 개발자 서버로 업로드하지 않습니다."],
      list: ["튜너 실시간 분석을 위한 마이크 오디오", "기준 주파수, 이조, 화면 모드 등 로컬 설정", "사용자가 직접 보낸 피드백 이메일 내용"]
    },
    {
      title: "2. 이용 목적",
      list: ["메트로놈 및 튜너 기능 제공", "로컬 환경설정 저장", "사용자가 요청한 문의 처리"]
    },
    {
      title: "3. 권한 안내",
      paragraphs: ["앱은 마이크 권한을 요청할 수 있습니다. 거부해도 마이크가 필요 없는 기능은 사용할 수 있습니다."]
    },
    {
      title: "4. 저장 및 공유",
      list: ["오디오 분석은 기기 내에서 처리", "설정 데이터는 기기에 로컬 저장", "사용자가 메일/스토어 링크를 직접 실행하지 않는 한 제3자 전송 없음"]
    },
    {
      title: "5. 사용자 선택권",
      list: ["iOS 설정에서 마이크 권한 끄기", "앱 내 설정 초기화", "앱 삭제로 로컬 데이터 제거"]
    }
  }
};

const GUIDE_SECTIONS = {
  "zh-Hans": [
    { title: "1. 功能概览", list: ["节拍器：BPM、拍号、音色", "校音器：实时音高检测与音分反馈", "标准频率：支持预设与自定义", "移调乐器：适配移调显示"] },
    { title: "2. 快速开始", ordered: ["打开应用，进入节拍器或校音器页面", "首次使用校音器时授予麦克风权限", "根据乐器选择标准频率和移调设置"] },
    { title: "3. 校音建议", list: ["尽量在安静环境使用", "持续且稳定发音以获得更平滑反馈", "指针在绿色范围时说明音准更接近目标"] },
    { title: "4. 常见问题", paragraphs: ["如果检测异常，请先检查麦克风权限；必要时重置设置并重启应用。"] }
  ],
  en: [
    { title: "1. Feature Overview", list: ["Metronome: BPM, time signature, sound themes", "Tuner: real-time pitch and cents feedback", "Standard pitch: presets and custom values", "Transposing instruments support"] },
    { title: "2. Quick Start", ordered: ["Open the app and choose Metronome or Tuner", "Grant microphone permission for tuner on first use", "Set standard pitch and transposition for your instrument"] },
    { title: "3. Tuning Tips", list: ["Use in a quieter environment", "Sustain a stable tone for smoother feedback", "Green range indicates closer intonation"] },
    { title: "4. FAQ", paragraphs: ["If detection looks abnormal, verify microphone permission first. You can also reset settings and relaunch the app."] }
  ],
  de: [
    { title: "1. Funktionsuberblick", list: ["Metronom mit BPM, Taktart und Klang", "Tuner mit Echtzeit-Tonhohe und Cent-Anzeige", "Standardfrequenz mit Presets und eigener Eingabe", "Unterstutzung fur transponierende Instrumente"] },
    { title: "2. Schnellstart", ordered: ["App offnen und Metronom oder Tuner wahlen", "Beim ersten Tuner-Start Mikrofonzugriff erlauben", "Standardfrequenz und Transposition passend zum Instrument setzen"] },
    { title: "3. Tipps zum Stimmen", list: ["Moglichst in ruhiger Umgebung nutzen", "Ton gleichmassig halten", "Gruner Bereich bedeutet naher am Zielton"] },
    { title: "4. FAQ", paragraphs: ["Bei auffalliger Erkennung zuerst Mikrofonrechte prufen. Falls notig Einstellungen zurucksetzen und App neu starten."] }
  ],
  fr: [
    { title: "1. Vue d'ensemble", list: ["Metronome: BPM, mesure, themes sonores", "Accordeur: detection de hauteur et cents en temps reel", "Frequence standard: presets et valeurs personnalisees", "Prise en charge des instruments transpositeurs"] },
    { title: "2. Demarrage rapide", ordered: ["Ouvrir l'app et choisir Metronome ou Accordeur", "Autoriser le micro au premier lancement de l'accordeur", "Regler frequence standard et transposition selon l'instrument"] },
    { title: "3. Conseils d'accordage", list: ["Utiliser dans un environnement calme", "Maintenir un son stable", "La zone verte indique une meilleure justesse"] },
    { title: "4. FAQ", paragraphs: ["En cas de detection anormale, verifiez d'abord l'autorisation micro. Vous pouvez aussi reinitialiser les reglages et relancer l'app."] }
  ],
  it: [
    { title: "1. Panoramica", list: ["Metronomo: BPM, misura, temi sonori", "Accordatore: rilevamento altezza e cents in tempo reale", "Frequenza standard: preset e valori personalizzati", "Supporto strumenti traspositori"] },
    { title: "2. Avvio rapido", ordered: ["Apri l'app e scegli Metronomo o Accordatore", "Concedi il microfono al primo uso dell'accordatore", "Imposta frequenza standard e trasposizione in base allo strumento"] },
    { title: "3. Consigli di accordatura", list: ["Usa l'app in ambiente piu silenzioso possibile", "Mantieni un suono stabile", "La zona verde indica intonazione piu vicina al target"] },
    { title: "4. FAQ", paragraphs: ["Se il rilevamento sembra anomalo, controlla prima i permessi microfono. In caso di dubbi, reimposta le impostazioni e riavvia l'app."] }
  ],
  ko: [
    { title: "1. 기능 개요", list: ["메트로놈: BPM, 박자표, 사운드 테마", "튜너: 실시간 음높이/센트 표시", "기준 주파수: 프리셋 및 사용자 설정", "이조 악기 지원"] },
    { title: "2. 빠른 시작", ordered: ["앱을 열고 메트로놈 또는 튜너 선택", "튜너 첫 사용 시 마이크 권한 허용", "악기에 맞게 기준 주파수와 이조 설정"] },
    { title: "3. 튜닝 팁", list: ["가능하면 조용한 환경에서 사용", "지속적이고 안정적인 발음을 유지", "녹색 범위일수록 목표 음정에 가깝습니다"] },
    { title: "4. 자주 묻는 질문", paragraphs: ["감지가 이상하면 먼저 마이크 권한을 확인하세요. 필요하면 설정 초기화 후 앱을 다시 실행하세요."] }
  }
};

const CONTACT_EMAIL = "augment_idylls.3u@icloud.com";
const DATE_VALUE = "2026-02-06";

function toSupportedLang(raw) {
  if (!raw) return null;
  const normalized = raw.toLowerCase();
  if (normalized.startsWith("zh")) return "zh-Hans";
  if (normalized.startsWith("en")) return "en";
  if (normalized.startsWith("de")) return "de";
  if (normalized.startsWith("fr")) return "fr";
  if (normalized.startsWith("it")) return "it";
  if (normalized.startsWith("ko")) return "ko";
  return null;
}

function resolveLang() {
  const params = new URLSearchParams(window.location.search);
  const queryLang = toSupportedLang(params.get("lang"));
  if (queryLang) return queryLang;

  const navLangs = navigator.languages || [navigator.language];
  for (const lang of navLangs) {
    const match = toSupportedLang(lang);
    if (match) return match;
  }
  return "en";
}

function setLangInUrl(lang) {
  const url = new URL(window.location.href);
  url.searchParams.set("lang", lang);
  window.history.replaceState({}, "", url.toString());
}

function updatePreserveLangLinks(lang) {
  document.querySelectorAll("a[data-preserve-lang='1']").forEach((a) => {
    const url = new URL(a.getAttribute("href"), window.location.href);
    url.searchParams.set("lang", lang);
    a.setAttribute("href", url.pathname + url.search + url.hash);
  });
}

function fillSimpleStrings(lang) {
  const table = STRINGS[lang] || STRINGS.en;
  document.documentElement.lang = lang;

  const picker = document.getElementById("lang-picker");
  if (picker) picker.value = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (table[key]) el.textContent = table[key];
  });
}

function createSectionNode(section, ordered) {
  const wrapper = document.createElement("section");
  wrapper.className = "section";

  const h2 = document.createElement("h2");
  h2.textContent = section.title;
  wrapper.appendChild(h2);

  if (section.paragraphs) {
    section.paragraphs.forEach((txt) => {
      const p = document.createElement("p");
      p.textContent = txt;
      wrapper.appendChild(p);
    });
  }

  const listItems = ordered ? section.ordered : section.list;
  if (listItems && listItems.length) {
    const list = document.createElement(ordered ? "ol" : "ul");
    listItems.forEach((txt) => {
      const li = document.createElement("li");
      li.textContent = txt;
      list.appendChild(li);
    });
    wrapper.appendChild(list);
  }

  return wrapper;
}

function renderPrivacy(lang) {
  const stack = document.getElementById("content-stack");
  if (!stack) return;
  stack.innerHTML = "";
  const data = PRIVACY_SECTIONS[lang] || PRIVACY_SECTIONS.en;
  data.forEach((section) => {
    stack.appendChild(createSectionNode(section, false));
  });
}

function renderGuide(lang) {
  const stack = document.getElementById("content-stack");
  if (!stack) return;
  stack.innerHTML = "";
  const data = GUIDE_SECTIONS[lang] || GUIDE_SECTIONS.en;
  data.forEach((section) => {
    const hasOrdered = Array.isArray(section.ordered) && section.ordered.length > 0;
    stack.appendChild(createSectionNode(section, hasOrdered));
  });
}

function initPage() {
  const lang = resolveLang();
  setLangInUrl(lang);
  fillSimpleStrings(lang);
  updatePreserveLangLinks(lang);

  const table = STRINGS[lang] || STRINGS.en;
  const effective = document.getElementById("effective-date");
  const updated = document.getElementById("updated-date");
  const contact = document.getElementById("contact-email");

  if (effective) effective.textContent = `${table.effectiveDateLabel}: ${DATE_VALUE}`;
  if (updated) updated.textContent = `${table.updatedDateLabel}: ${DATE_VALUE}`;
  if (contact) contact.textContent = CONTACT_EMAIL;

  const page = document.body.getAttribute("data-page");
  if (page === "privacy") renderPrivacy(lang);
  if (page === "guide") renderGuide(lang);

  const picker = document.getElementById("lang-picker");
  if (picker) {
    picker.addEventListener("change", (e) => {
      const next = e.target.value;
      setLangInUrl(next);
      fillSimpleStrings(next);
      updatePreserveLangLinks(next);

      const nextTable = STRINGS[next] || STRINGS.en;
      if (effective) effective.textContent = `${nextTable.effectiveDateLabel}: ${DATE_VALUE}`;
      if (updated) updated.textContent = `${nextTable.updatedDateLabel}: ${DATE_VALUE}`;

      if (page === "privacy") renderPrivacy(next);
      if (page === "guide") renderGuide(next);
    });
  }
}

document.addEventListener("DOMContentLoaded", initPage);
