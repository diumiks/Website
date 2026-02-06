const SUPPORTED_LANGS = ["zh-Hans", "en", "de", "fr", "it", "ko"];
const LANG_LABELS = {
  "zh-Hans": "简体中文",
  en: "English",
  de: "Deutsch",
  fr: "Français",
  it: "Italiano",
  ko: "한국어"
};
const LAST_UPDATED = "2026-02-06";
const CONTACT_EMAIL = "augment_idylls.3u@icloud.com";

const CONTENT = {
  "zh-Hans": {
    common: {
      topBrand: "节拍器+",
      topLinks: [],
      docTitle: "节拍器+",
      docSubTitle: "",
      languageLabel: "语言",
      sidebarBack: "< 返回文档首页",
      sidebarFilterPlaceholder: "筛选目录",
      onThisPage: "本页目录",
      docsGroupTitle: "核心文档",
      quickGroupTitle: "发布与合规",
      footer: "如需商务或技术支持，请发送邮件至"
    },
    home: {
      kicker: "Framework",
      title: "节拍器+",
      subtitle: "用于器乐与人声练习的节拍器与校音器，强调响应快、反馈稳、上手直接。",
      effectiveLabel: "生效日期",
      updatedLabel: "最后更新",
      sidebarTitle: "节拍器+",
      navGroups: [
        {
          title: "核心文档",
          items: [
            { type: "link", label: "隐私政策", href: "./privacy-policy.html" },
            { type: "link", label: "使用说明", href: "./user-guide.html" }
          ]
        },
        {
          title: "发布与合规",
          items: [
            { type: "anchor", label: "上架检查清单", id: "release-checklist" },
            { type: "anchor", label: "文档与联系信息", id: "publishing-info" }
          ]
        }
      ],
      cards: [
        {
          title: "隐私政策",
          desc: "覆盖权限、数据处理、第三方服务、保留期限、用户权利与联系渠道，适用于 App Store 提交。",
          href: "./privacy-policy.html"
        },
        {
          title: "使用说明",
          desc: "覆盖节拍器、校音器、标准频率、移调、稳定性建议、故障排查和已知限制。",
          href: "./user-guide.html"
        }
      ],
      checklistTitle: "上架检查清单",
      checklist: [
        "在 App Store Connect 的“App 隐私”中，确保声明与隐私政策一致。",
        "隐私政策 URL 建议填写固定地址：`/privacy-policy.html`。",
        "如新增网络分析、登录系统或云同步功能，需同步更新隐私政策并重新审核。",
        "若新增可识别用户的数据字段（邮箱、账号、设备标识），必须更新隐私标签。"
      ],
      infoTitle: "文档与联系信息",
      infoItems: [
        { label: "支持语言", value: "简体中文、English、Deutsch、Français、Italiano、한국어" },
        { label: "隐私政策 URL", value: "/privacy-policy.html" },
        { label: "使用说明 URL", value: "/user-guide.html" },
        { label: "反馈邮箱", value: CONTACT_EMAIL }
      ]
    },
    privacy: {
      kicker: "Legal",
      title: "隐私政策",
      subtitle: "本政策说明节拍器+如何处理数据、为什么处理、你可做出的选择以及联系我们的方式。",
      effectiveLabel: "生效日期",
      updatedLabel: "最后更新",
      sidebarTitle: "隐私政策",
      sections: [
        {
          id: "scope",
          title: "1. 适用范围",
          paragraphs: [
            "本政策适用于节拍器+ iOS 应用及对应文档页面。",
            "当前版本不要求注册账号，也不要求绑定手机号或第三方账号。"
          ]
        },
        {
          id: "data",
          title: "2. 我们处理的数据",
          bullets: [
            "麦克风音频：仅用于校音器实时分析，默认在设备本地处理。",
            "本地偏好设置：如标准频率、移调设置、界面选项、最近使用配置。",
            "主动反馈信息：当你通过系统邮件联系时，邮件内容由你主动提供。"
          ]
        },
        {
          id: "permissions",
          title: "3. 权限与系统接口",
          bullets: [
            "麦克风权限：用于校音器；拒绝后不影响不依赖麦克风的节拍器功能。",
            "系统邮件与 App Store 跳转：仅在你主动点击相关入口时触发。"
          ]
        },
        {
          id: "purpose",
          title: "4. 数据用途与处理依据",
          bullets: [
            "提供节拍器、校音器、移调与标准频率等核心能力。",
            "保存你的本地偏好，减少重复设置成本。",
            "在你主动联系时定位与处理产品问题。"
          ],
          paragraphs: [
            "处理依据主要是你对功能的主动使用与授权（例如麦克风权限授权）。"
          ]
        },
        {
          id: "third-party",
          title: "5. 第三方服务与外部链接",
          bullets: [
            "应用内可能跳转到 Apple 提供的页面（如 App Store、邮件应用）。",
            "当前版本不集成第三方广告 SDK，不进行个性化广告画像。"
          ]
        },
        {
          id: "storage",
          title: "6. 存储位置、保留期限与删除",
          bullets: [
            "应用设置数据保存在你的设备本地。",
            "你可通过“重置设置”恢复默认，或卸载应用清除本地数据。",
            "我们不会在开发者自建服务器长期保存你的音频数据。"
          ]
        },
        {
          id: "security",
          title: "7. 安全措施",
          bullets: [
            "尽量减少数据处理范围，仅收集提供功能所必需的信息。",
            "优先采用本地处理路径，降低数据外发风险。",
            "定期在版本迭代中修复稳定性与安全相关问题。"
          ]
        },
        {
          id: "children",
          title: "8. 儿童与未成年人",
          paragraphs: [
            "本应用不以收集儿童个人信息为目的。",
            "若监护人认为未成年人在未经同意情况下提交了个人信息，请通过下方邮箱联系我们。"
          ]
        },
        {
          id: "region",
          title: "9. 适用地区与跨境说明",
          paragraphs: [
            "本应用面向全球用户发布。若后续功能涉及跨境数据传输，我们会在政策更新中明确披露。"
          ]
        },
        {
          id: "label-map",
          title: "10. App Store 隐私标签对应",
          bullets: [
            "“诊断”和“使用数据”类标签应与实际 SDK 与日志方案保持一致。",
            "若功能新增账号体系、云同步或分析 SDK，需同步更新隐私标签。"
          ]
        },
        {
          id: "changes",
          title: "11. 政策更新",
          paragraphs: [
            "当功能与数据处理方式发生变化时，我们会更新本页面并修改“最后更新”日期。"
          ]
        },
        {
          id: "contact",
          title: "12. 联系方式",
          paragraphs: [
            "隐私相关问题、数据处理请求或合规咨询，请邮件联系：augment_idylls.3u@icloud.com。"
          ]
        }
      ]
    },
    guide: {
      kicker: "Guide",
      title: "使用说明",
      subtitle: "本说明覆盖上手流程、器乐与人声校音建议、性能调优、故障排查与已知限制。",
      effectiveLabel: "版本日期",
      updatedLabel: "最后更新",
      sidebarTitle: "使用说明",
      sections: [
        {
          id: "audience",
          title: "1. 适用场景",
          bullets: [
            "日常基本功训练（节奏、音准）。",
            "排练前快速校音与速度确认。",
            "器乐与人声练习的实时反馈。"
          ]
        },
        {
          id: "features",
          title: "2. 功能总览",
          bullets: [
            "节拍器：支持 BPM、拍号与音色节拍提示。",
            "校音器：实时显示音高与音分偏差。",
            "标准频率：支持常用预设和自定义管理。",
            "移调乐器：支持移调显示辅助。"
          ]
        },
        {
          id: "quick-start",
          title: "3. 快速开始",
          ordered: [
            "首次进入校音器时允许麦克风权限。",
            "在设置中确认标准频率与移调选项。",
            "发出稳定音并观察指针与音分变化。",
            "在绿色区间内微调，直到稳定接近中心。"
          ]
        },
        {
          id: "metronome",
          title: "4. 节拍器使用建议",
          bullets: [
            "先慢速后提速：建议每次提升 3-6 BPM。",
            "先稳定拍内，再训练拍间转换。",
            "长时练习建议开启省电模式并控制音量。"
          ]
        },
        {
          id: "tuner",
          title: "5. 校音器使用建议",
          bullets: [
            "尽量在较安静环境使用，减少环境噪声干扰。",
            "连续、稳定发音会得到更平滑的指针反馈。",
            "器乐建议靠近麦克风 20-50cm；人声可稍近。"
          ]
        },
        {
          id: "freq-trans",
          title: "6. 标准频率与移调",
          paragraphs: [
            "常用标准频率为 440Hz。合奏或特定编制可使用 442Hz 等预设。",
            "若你使用移调乐器，建议先确认乐器调性再开启对应移调选项。"
          ]
        },
        {
          id: "workflow",
          title: "7. 推荐练习流程",
          ordered: [
            "先用校音器确认音准基线。",
            "再用节拍器做分解练习与速度递增。",
            "最后关闭视觉提示，回到耳朵主导复测。"
          ]
        },
        {
          id: "latency",
          title: "8. 响应速度与准确度建议",
          bullets: [
            "若反馈偏慢，先检查环境噪声与发音稳定性。",
            "若反馈抖动大，可适当增加发音持续时间。",
            "不同设备麦克风与测试环境会带来体感差异。"
          ]
        },
        {
          id: "performance",
          title: "9. 电量与性能",
          bullets: [
            "长时间使用建议降低屏幕亮度。",
            "后台高负载应用可能影响音频实时性。",
            "发热明显时建议间隔休息后继续。"
          ]
        },
        {
          id: "accessibility",
          title: "10. 可用性与无障碍",
          bullets: [
            "建议在系统中启用合适字体大小与对比度。",
            "尽量避免仅依赖颜色判断，可结合数值读数。"
          ]
        },
        {
          id: "troubleshooting",
          title: "11. 故障排查",
          bullets: [
            "无检测：确认麦克风权限与输入音量。",
            "频繁跳动：检查环境噪声或声源距离。",
            "切换后无变化：重启页面或重置设置。"
          ]
        },
        {
          id: "limits",
          title: "12. 已知限制与反馈",
          paragraphs: [
            "极端噪声环境、极短促音头或非常弱音输入会降低检测稳定性。",
            "若你在特定乐器或设备上遇到问题，请附上机型、系统版本、场景描述和录屏发送反馈。"
          ],
          code: "反馈建议模板\n- 设备型号:\n- iOS 版本:\n- 功能页面: 节拍器 / 校音器\n- 复现步骤:\n- 期望行为与实际行为:\n- 录屏或音频附件(可选):"
        }
      ]
    }
  },
  en: {
    common: {
      topBrand: "SimpleTick",
      topLinks: [],
      docTitle: "SimpleTick",
      docSubTitle: "",
      languageLabel: "Language",
      sidebarBack: "< Back to Docs Home",
      sidebarFilterPlaceholder: "Filter",
      onThisPage: "On This Page",
      docsGroupTitle: "Core Docs",
      quickGroupTitle: "Release & Compliance",
      footer: "For technical or business inquiries, contact"
    },
    home: {
      kicker: "Framework",
      title: "SimpleTick",
      subtitle: "A practice-focused metronome and tuner for instruments and voice, tuned for fast response and stable feedback.",
      effectiveLabel: "Effective",
      updatedLabel: "Updated",
      sidebarTitle: "SimpleTick",
      navGroups: [
        {
          title: "Core Docs",
          items: [
            { type: "link", label: "Privacy Policy", href: "./privacy-policy.html" },
            { type: "link", label: "User Guide", href: "./user-guide.html" }
          ]
        },
        {
          title: "Release & Compliance",
          items: [
            { type: "anchor", label: "App Store Checklist", id: "release-checklist" },
            { type: "anchor", label: "Publishing Info", id: "publishing-info" }
          ]
        }
      ],
      cards: [
        {
          title: "Privacy Policy",
          desc: "Covers permissions, data handling, third-party links, retention, user rights, and support contacts.",
          href: "./privacy-policy.html"
        },
        {
          title: "User Guide",
          desc: "Covers metronome and tuner workflows, standard pitch, transposition, reliability tips, and troubleshooting.",
          href: "./user-guide.html"
        }
      ],
      checklistTitle: "App Store Checklist",
      checklist: [
        "Keep App Store privacy labels consistent with this policy.",
        "Use a stable public URL for privacy policy: `/privacy-policy.html`.",
        "If you add analytics, account, or cloud-sync features, update policy and labels before release.",
        "Re-review microphone permission messaging after each major tuner update."
      ],
      infoTitle: "Publishing Information",
      infoItems: [
        { label: "Supported Languages", value: "zh-Hans, English, Deutsch, Français, Italiano, 한국어" },
        { label: "Privacy URL", value: "/privacy-policy.html" },
        { label: "Guide URL", value: "/user-guide.html" },
        { label: "Support", value: CONTACT_EMAIL }
      ]
    },
    privacy: {
      kicker: "Legal",
      title: "Privacy Policy",
      subtitle: "This policy explains what data SimpleTick processes, why it is processed, and what choices you have.",
      effectiveLabel: "Effective",
      updatedLabel: "Updated",
      sidebarTitle: "Privacy Policy",
      sections: [
        { id: "scope", title: "1. Scope", paragraphs: ["This policy applies to the SimpleTick iOS app and its public documentation pages."] },
        {
          id: "data",
          title: "2. Data We Process",
          bullets: [
            "Microphone audio for real-time tuner analysis (processed on-device).",
            "Local preferences such as standard pitch, transposition, and display options.",
            "Feedback email content you voluntarily send."
          ]
        },
        {
          id: "permissions",
          title: "3. Permissions",
          bullets: [
            "Microphone access is required for tuner mode.",
            "Email/App Store links are opened only when you trigger them."
          ]
        },
        {
          id: "purpose",
          title: "4. Purpose and Basis",
          bullets: [
            "Provide core metronome and tuner functionality.",
            "Persist local settings for a better experience.",
            "Handle support requests initiated by you."
          ]
        },
        {
          id: "third-party",
          title: "5. Third-Party Services",
          bullets: [
            "The app may open Apple services such as App Store and Mail.",
            "Current versions do not include third-party ad SDKs."
          ]
        },
        {
          id: "storage",
          title: "6. Storage, Retention, Deletion",
          bullets: [
            "Settings are stored locally on your device.",
            "You may reset settings in-app or remove local data by uninstalling.",
            "No persistent developer-side audio storage is used in current versions."
          ]
        },
        {
          id: "security",
          title: "7. Security",
          bullets: [
            "Data minimization is applied whenever possible.",
            "On-device processing is preferred to reduce exposure.",
            "Stability and security improvements are shipped through updates."
          ]
        },
        {
          id: "children",
          title: "8. Children",
          paragraphs: ["The app is not designed to intentionally collect personal data from children."]
        },
        {
          id: "region",
          title: "9. Regions and Transfers",
          paragraphs: ["The app is distributed globally. Any future cross-border data transfer changes will be disclosed in policy updates."]
        },
        {
          id: "label-map",
          title: "10. App Store Privacy Label Alignment",
          bullets: [
            "App privacy labels must stay aligned with actual SDK and logging behavior.",
            "If account or cloud features are added, labels and this policy must be revised before release."
          ]
        },
        { id: "changes", title: "11. Policy Updates", paragraphs: ["We may update this policy when product behavior changes. The update date will be adjusted accordingly."] },
        { id: "contact", title: "12. Contact", paragraphs: ["For privacy-related requests, contact: augment_idylls.3u@icloud.com"] }
      ]
    },
    guide: {
      kicker: "Guide",
      title: "User Guide",
      subtitle: "Setup, tuning workflow, performance recommendations, troubleshooting, and known limitations.",
      effectiveLabel: "Version",
      updatedLabel: "Updated",
      sidebarTitle: "User Guide",
      sections: [
        { id: "audience", title: "1. Supported Scenarios", bullets: ["Daily practice", "Pre-rehearsal intonation checks", "Instrument and voice training"] },
        { id: "features", title: "2. Feature Overview", bullets: ["Metronome (BPM, meter, sound themes)", "Tuner (pitch and cents feedback)", "Standard pitch presets and custom values", "Transposing instrument support"] },
        { id: "quick-start", title: "3. Quick Start", ordered: ["Grant microphone permission for tuner mode", "Set standard pitch and transposition", "Sustain a stable tone and monitor cents", "Adjust toward center and green range"] },
        { id: "metronome", title: "4. Metronome Tips", bullets: ["Increase tempo gradually", "Stabilize pulse before complexity", "Use lower output volume during long sessions"] },
        { id: "tuner", title: "5. Tuner Tips", bullets: ["Use a quieter room", "Sustain tone for smoother feedback", "Maintain consistent source-to-mic distance"] },
        { id: "freq-trans", title: "6. Standard Pitch and Transposition", paragraphs: ["A4=440Hz is default in most contexts; ensembles may prefer alternatives such as 442Hz.", "Enable transposition according to your instrument key."] },
        { id: "workflow", title: "7. Recommended Practice Flow", ordered: ["Tune first", "Practice rhythm with metronome", "Retest with less visual dependency"] },
        { id: "latency", title: "8. Latency and Accuracy Notes", bullets: ["Room noise and unstable tone can feel like lag", "Different devices have different microphone response", "Use consistent attack and sustain for better stability"] },
        { id: "performance", title: "9. Battery and Performance", bullets: ["Reduce brightness for long sessions", "Background heavy apps may affect audio timing", "Let the device cool down if thermals rise"] },
        { id: "accessibility", title: "10. Accessibility", bullets: ["Adjust system text size and contrast settings", "Use numeric readouts in addition to color cues"] },
        { id: "troubleshooting", title: "11. Troubleshooting", bullets: ["No detection: check microphone permission", "Unstable reading: reduce ambient noise", "No visible update after setting changes: relaunch or reset settings"] },
        {
          id: "limits",
          title: "12. Known Limits and Feedback",
          paragraphs: ["Very short transient attacks, extreme noise, or very low-level input can reduce tuning stability."],
          code: "Feedback Template\n- Device model:\n- iOS version:\n- Screen (Metronome/Tuner):\n- Repro steps:\n- Expected vs actual:\n- Video or audio attachment (optional):"
        }
      ]
    }
  },
  de: {
    common: {
      topBrand: "SimpleTick",
      topLinks: [],
      docTitle: "SimpleTick",
      docSubTitle: "",
      languageLabel: "Sprache",
      sidebarBack: "< Zuruck zur Startseite",
      sidebarFilterPlaceholder: "Filter",
      onThisPage: "Auf dieser Seite",
      docsGroupTitle: "Kern-Dokumente",
      quickGroupTitle: "Release & Compliance",
      footer: "Bei technischen oder geschäftlichen Fragen"
    },
    home: {
      kicker: "Framework",
      title: "SimpleTick",
      subtitle: "Metronom und Tuner fur Instrumente und Gesang mit schneller Reaktion und stabiler Anzeige.",
      effectiveLabel: "Gultig",
      updatedLabel: "Aktualisiert",
      sidebarTitle: "SimpleTick",
      navGroups: [
        {
          title: "Kern-Dokumente",
          items: [
            { type: "link", label: "Datenschutz", href: "./privacy-policy.html" },
            { type: "link", label: "Benutzerhandbuch", href: "./user-guide.html" }
          ]
        },
        {
          title: "Release & Compliance",
          items: [
            { type: "anchor", label: "App-Store Checkliste", id: "release-checklist" },
            { type: "anchor", label: "Veroffentlichungsdaten", id: "publishing-info" }
          ]
        }
      ],
      cards: [
        { title: "Datenschutz", desc: "Berechtigungen, Datenverarbeitung, Drittanbieter-Links, Aufbewahrung und Rechte.", href: "./privacy-policy.html" },
        { title: "Benutzerhandbuch", desc: "Bedienung von Metronom und Tuner, Standardfrequenz, Transposition und Fehlersuche.", href: "./user-guide.html" }
      ],
      checklistTitle: "App-Store Checkliste",
      checklist: [
        "Datenschutzangaben im App Store mit dieser Seite abgleichen.",
        "Feste URL fur die Datenschutzerklarung verwenden: `/privacy-policy.html`.",
        "Bei neuen Analyse- oder Konto-Funktionen vor Release Labels aktualisieren.",
        "Mikrofon-Hinweise nach groseren Tuner-Anderungen erneut prufen."
      ],
      infoTitle: "Veroffentlichungsdaten",
      infoItems: [
        { label: "Sprachen", value: "zh-Hans, English, Deutsch, Français, Italiano, 한국어" },
        { label: "Datenschutz-URL", value: "/privacy-policy.html" },
        { label: "Guide-URL", value: "/user-guide.html" },
        { label: "Support", value: CONTACT_EMAIL }
      ]
    },
    privacy: {
      kicker: "Legal",
      title: "Datenschutzerklarung",
      subtitle: "Diese Seite erklart, welche Daten verarbeitet werden, warum und welche Optionen du hast.",
      effectiveLabel: "Gultig",
      updatedLabel: "Aktualisiert",
      sidebarTitle: "Datenschutzerklarung",
      sections: [
        { id: "scope", title: "1. Geltungsbereich", paragraphs: ["Gilt fur die SimpleTick iOS-App und diese Dokumentseiten."] },
        { id: "data", title: "2. Verarbeitete Daten", bullets: ["Mikrofon-Audio fur Echtzeit-Tuner (lokal)", "Lokale Einstellungen", "Freiwillig gesendete Support-E-Mails"] },
        { id: "permissions", title: "3. Berechtigungen", bullets: ["Mikrofon fur Tuner-Modus", "Mail/App-Store Offnung nur nach Nutzeraktion"] },
        { id: "purpose", title: "4. Zwecke", bullets: ["Kernfunktionen bereitstellen", "Lokale Einstellungen speichern", "Support-Anfragen bearbeiten"] },
        { id: "third-party", title: "5. Drittanbieter", bullets: ["Apple-Dienste konnen geoffnet werden", "Keine integrierten Werbe-SDKs im aktuellen Stand"] },
        { id: "storage", title: "6. Speicherung und Loschung", bullets: ["Einstellungen lokal auf dem Gerat", "Reset in der App oder Deinstallation", "Keine dauerhafte Audio-Speicherung auf Entwickler-Servern"] },
        { id: "security", title: "7. Sicherheit", bullets: ["Datenminimierung", "Bevorzugte On-Device Verarbeitung", "Regelmasige Stabilitats-Updates"] },
        { id: "children", title: "8. Kinder", paragraphs: ["Die App ist nicht zur gezielten Datenerhebung bei Kindern ausgelegt."] },
        { id: "region", title: "9. Regionen", paragraphs: ["Globale Verfugbarkeit; Anderungen bei Datentransfers werden transparent veroffentlicht."] },
        { id: "label-map", title: "10. App-Store Label", bullets: ["Labels mussen mit tatsachlichem Verhalten ubereinstimmen", "Bei neuen Cloud/Konto-Funktionen vorher anpassen"] },
        { id: "changes", title: "11. Aktualisierungen", paragraphs: ["Bei Anderungen wird diese Seite aktualisiert und datiert."] },
        { id: "contact", title: "12. Kontakt", paragraphs: ["Datenschutz-Anfragen: augment_idylls.3u@icloud.com"] }
      ]
    },
    guide: {
      kicker: "Guide",
      title: "Benutzerhandbuch",
      subtitle: "Einrichtung, Tuning-Workflow, Performance-Hinweise, Fehlersuche und bekannte Grenzen.",
      effectiveLabel: "Version",
      updatedLabel: "Aktualisiert",
      sidebarTitle: "Benutzerhandbuch",
      sections: [
        { id: "audience", title: "1. Einsatzbereiche", bullets: ["Tagliches Uben", "Schnelles Vorab-Stimmen", "Instrumente und Gesang"] },
        { id: "features", title: "2. Funktionsuberblick", bullets: ["Metronom", "Tuner", "Standardfrequenz", "Transposition"] },
        { id: "quick-start", title: "3. Schnellstart", ordered: ["Mikrofon erlauben", "Standardfrequenz setzen", "Stabilen Ton halten", "Zur Mitte nachregeln"] },
        { id: "metronome", title: "4. Metronom Tipps", bullets: ["Tempo in kleinen Schritten erhohen", "Zuerst Stabilitat, dann Komplexitat", "Bei langen Sessions Lautstarke moderat halten"] },
        { id: "tuner", title: "5. Tuner Tipps", bullets: ["Ruhige Umgebung bevorzugen", "Konstanten Ton halten", "Abstand Mikrofon-Quelle gleichmassig"] },
        { id: "freq-trans", title: "6. Standardfrequenz und Transposition", paragraphs: ["A4=440Hz ist Standard; Ensembles nutzen teils 442Hz.", "Transposition passend zum Instrument aktivieren."] },
        { id: "workflow", title: "7. Empfohlener Ablauf", ordered: ["Erst stimmen", "Dann Rhythmus trainieren", "Zum Schluss ohne visuelle Hilfe gegenprufen"] },
        { id: "latency", title: "8. Latenz und Genauigkeit", bullets: ["Umgebungsgerausche konnen als Lag wirken", "Mikrofoncharakteristik ist gerateabhangig", "Konstante Tongebung verbessert Stabilitat"] },
        { id: "performance", title: "9. Akku und Leistung", bullets: ["Helligkeit reduzieren", "Hintergrundlast minimieren", "Bei Hitze kurze Pause"] },
        { id: "accessibility", title: "10. Barrierefreiheit", bullets: ["Systemschrift und Kontrast anpassen", "Neben Farben auch Zahlenwerte nutzen"] },
        { id: "troubleshooting", title: "11. Fehlersuche", bullets: ["Keine Erkennung: Mikrofonrechte prufen", "Instabile Anzeige: Storquellen reduzieren", "Anderungen greifen nicht: Neustart/Reset"] },
        { id: "limits", title: "12. Bekannte Grenzen und Feedback", paragraphs: ["Sehr kurze Attacken, starke Storgerausche oder sehr leise Signale konnen die Stabilitat mindern."], code: "Feedback Vorlage\n- Geratemodell:\n- iOS Version:\n- Bildschirm (Metronom/Tuner):\n- Schritte zur Reproduktion:\n- Erwartet vs Ist:\n- Video/Audio (optional):" }
      ]
    }
  },
  fr: {
    common: {
      topBrand: "SimpleTick",
      topLinks: [],
      docTitle: "SimpleTick",
      docSubTitle: "",
      languageLabel: "Langue",
      sidebarBack: "< Retour a l'accueil",
      sidebarFilterPlaceholder: "Filtrer",
      onThisPage: "Sur cette page",
      docsGroupTitle: "Documents principaux",
      quickGroupTitle: "Publication & conformite",
      footer: "Pour toute question technique ou commerciale"
    },
    home: {
      kicker: "Framework",
      title: "SimpleTick",
      subtitle: "Metronome et accordeur pour instruments et voix, avec reactivite rapide et retour stable.",
      effectiveLabel: "Effet",
      updatedLabel: "Mise a jour",
      sidebarTitle: "SimpleTick",
      navGroups: [
        {
          title: "Documents principaux",
          items: [
            { type: "link", label: "Politique de confidentialite", href: "./privacy-policy.html" },
            { type: "link", label: "Guide d'utilisation", href: "./user-guide.html" }
          ]
        },
        {
          title: "Publication & conformite",
          items: [
            { type: "anchor", label: "Checklist App Store", id: "release-checklist" },
            { type: "anchor", label: "Infos de publication", id: "publishing-info" }
          ]
        }
      ],
      cards: [
        { title: "Politique de confidentialite", desc: "Permissions, traitement des donnees, liens tiers, conservation et droits utilisateur.", href: "./privacy-policy.html" },
        { title: "Guide d'utilisation", desc: "Flux metronome/accordeur, frequence standard, transposition, conseils de stabilite et depannage.", href: "./user-guide.html" }
      ],
      checklistTitle: "Checklist App Store",
      checklist: [
        "Aligner les etiquettes de confidentialite App Store avec cette page.",
        "Utiliser une URL stable pour la politique: `/privacy-policy.html`.",
        "Mettre a jour politique et etiquettes avant toute nouvelle fonction cloud/compte/analytics.",
        "Revalider le texte de permission micro apres les mises a jour majeures du tuner."
      ],
      infoTitle: "Infos de publication",
      infoItems: [
        { label: "Langues", value: "zh-Hans, English, Deutsch, Français, Italiano, 한국어" },
        { label: "URL Privacy", value: "/privacy-policy.html" },
        { label: "URL Guide", value: "/user-guide.html" },
        { label: "Support", value: CONTACT_EMAIL }
      ]
    },
    privacy: {
      kicker: "Legal",
      title: "Politique de confidentialite",
      subtitle: "Cette page explique quelles donnees sont traitees, pourquoi, et quels choix vous avez.",
      effectiveLabel: "Effet",
      updatedLabel: "Mise a jour",
      sidebarTitle: "Confidentialite",
      sections: [
        { id: "scope", title: "1. Portee", paragraphs: ["S'applique a l'application iOS SimpleTick et aux pages de documentation."] },
        { id: "data", title: "2. Donnees traitees", bullets: ["Audio micro pour l'accordeur en temps reel (local)", "Preferences locales", "Contenu d'email envoye volontairement"] },
        { id: "permissions", title: "3. Permissions", bullets: ["Acces micro requis pour l'accordeur", "Liens Mail/App Store ouverts uniquement a votre demande"] },
        { id: "purpose", title: "4. Finalites", bullets: ["Fournir les fonctions principales", "Conserver vos reglages", "Traiter les demandes de support"] },
        { id: "third-party", title: "5. Services tiers", bullets: ["Ouverture possible des services Apple", "Pas de SDK publicitaire tiers dans la version actuelle"] },
        { id: "storage", title: "6. Stockage et suppression", bullets: ["Reglages stockes localement", "Suppression via reset ou desinstallation", "Pas de stockage audio permanent cote developpeur"] },
        { id: "security", title: "7. Securite", bullets: ["Minimisation des donnees", "Traitement local privilegie", "Correctifs de stabilite reguliers"] },
        { id: "children", title: "8. Mineurs", paragraphs: ["L'application n'est pas concue pour collecter volontairement des donnees d'enfants."] },
        { id: "region", title: "9. Regions", paragraphs: ["Distribution mondiale; toute evolution de transfert transfrontalier sera communiquee."] },
        { id: "label-map", title: "10. Etiquettes App Store", bullets: ["Les etiquettes doivent correspondre au comportement reel", "Mettre a jour avant ajout de fonctions compte/cloud"] },
        { id: "changes", title: "11. Mises a jour", paragraphs: ["La page est mise a jour en cas de changement de traitement de donnees."] },
        { id: "contact", title: "12. Contact", paragraphs: ["Questions confidentialite: augment_idylls.3u@icloud.com"] }
      ]
    },
    guide: {
      kicker: "Guide",
      title: "Guide d'utilisation",
      subtitle: "Installation rapide, workflow d'accordage, recommandations de performance et depannage.",
      effectiveLabel: "Version",
      updatedLabel: "Mise a jour",
      sidebarTitle: "Guide",
      sections: [
        { id: "audience", title: "1. Cas d'usage", bullets: ["Pratique quotidienne", "Verification rapide avant repetition", "Instruments et voix"] },
        { id: "features", title: "2. Vue d'ensemble", bullets: ["Metronome", "Accordeur", "Frequence standard", "Transposition"] },
        { id: "quick-start", title: "3. Demarrage rapide", ordered: ["Autoriser le micro", "Regler frequence et transposition", "Maintenir un son stable", "Ajuster vers le centre"] },
        { id: "metronome", title: "4. Conseils metronome", bullets: ["Augmenter le tempo progressivement", "Stabiliser le pulse d'abord", "Volume modere pour longues sessions"] },
        { id: "tuner", title: "5. Conseils accordeur", bullets: ["Utiliser un environnement calme", "Son continu et stable", "Distance source-micro coherente"] },
        { id: "freq-trans", title: "6. Frequence et transposition", paragraphs: ["A4=440Hz est la base commune; certains ensembles utilisent 442Hz.", "Activer la transposition selon l'instrument."] },
        { id: "workflow", title: "7. Flux recommande", ordered: ["Accorder", "Travailler au metronome", "Recontroler sans dependance visuelle"] },
        { id: "latency", title: "8. Latence et precision", bullets: ["Le bruit ambiant peut sembler un retard", "La reponse micro varie selon l'appareil", "Une attaque constante ameliore la stabilite"] },
        { id: "performance", title: "9. Batterie et performances", bullets: ["Baisser la luminosite", "Limiter les apps lourdes en arriere-plan", "Laisser refroidir l'appareil si necessaire"] },
        { id: "accessibility", title: "10. Accessibilite", bullets: ["Ajuster taille de texte et contraste", "Utiliser aussi les valeurs numeriques"] },
        { id: "troubleshooting", title: "11. Depannage", bullets: ["Pas de detection: verifier permission micro", "Lecture instable: reduire bruit ambiant", "Changement non pris en compte: relancer/reset"] },
        { id: "limits", title: "12. Limites connues et feedback", paragraphs: ["Les attaques tres courtes, le bruit fort et les signaux tres faibles peuvent reduire la stabilite."], code: "Modele de feedback\n- Appareil:\n- Version iOS:\n- Ecran (Metronome/Accordeur):\n- Etapes:\n- Attendu vs reel:\n- Video/audio (optionnel):" }
      ]
    }
  },
  it: {
    common: {
      topBrand: "SimpleTick",
      topLinks: [],
      docTitle: "SimpleTick",
      docSubTitle: "",
      languageLabel: "Lingua",
      sidebarBack: "< Torna alla home",
      sidebarFilterPlaceholder: "Filtra",
      onThisPage: "In questa pagina",
      docsGroupTitle: "Documenti principali",
      quickGroupTitle: "Release e conformita",
      footer: "Per domande tecniche o commerciali"
    },
    home: {
      kicker: "Framework",
      title: "SimpleTick",
      subtitle: "Metronomo e accordatore per strumenti e voce, con risposta rapida e feedback stabile.",
      effectiveLabel: "Effettivo",
      updatedLabel: "Aggiornato",
      sidebarTitle: "SimpleTick",
      navGroups: [
        {
          title: "Documenti principali",
          items: [
            { type: "link", label: "Informativa privacy", href: "./privacy-policy.html" },
            { type: "link", label: "Guida utente", href: "./user-guide.html" }
          ]
        },
        {
          title: "Release e conformita",
          items: [
            { type: "anchor", label: "Checklist App Store", id: "release-checklist" },
            { type: "anchor", label: "Info pubblicazione", id: "publishing-info" }
          ]
        }
      ],
      cards: [
        { title: "Informativa privacy", desc: "Permessi, trattamento dati, link di terze parti, conservazione e diritti utente.", href: "./privacy-policy.html" },
        { title: "Guida utente", desc: "Workflow metronomo/accordatore, frequenza standard, trasposizione e risoluzione problemi.", href: "./user-guide.html" }
      ],
      checklistTitle: "Checklist App Store",
      checklist: [
        "Allineare etichette privacy App Store con questa pagina.",
        "Usare URL stabile per la privacy policy: `/privacy-policy.html`.",
        "Aggiornare policy ed etichette prima di introdurre analytics/account/cloud.",
        "Ricontrollare il testo del permesso microfono dopo aggiornamenti principali del tuner."
      ],
      infoTitle: "Info pubblicazione",
      infoItems: [
        { label: "Lingue", value: "zh-Hans, English, Deutsch, Français, Italiano, 한국어" },
        { label: "URL Privacy", value: "/privacy-policy.html" },
        { label: "URL Guida", value: "/user-guide.html" },
        { label: "Supporto", value: CONTACT_EMAIL }
      ]
    },
    privacy: {
      kicker: "Legal",
      title: "Informativa privacy",
      subtitle: "Questa pagina descrive quali dati vengono trattati, perche e quali scelte hai.",
      effectiveLabel: "Effettivo",
      updatedLabel: "Aggiornato",
      sidebarTitle: "Privacy",
      sections: [
        { id: "scope", title: "1. Ambito", paragraphs: ["Si applica all'app iOS SimpleTick e alle pagine di documentazione."] },
        { id: "data", title: "2. Dati trattati", bullets: ["Audio microfono per accordatore in tempo reale (locale)", "Preferenze locali", "Contenuto email inviato volontariamente"] },
        { id: "permissions", title: "3. Permessi", bullets: ["Microfono richiesto per modalita accordatore", "Mail/App Store aperti solo su tua azione"] },
        { id: "purpose", title: "4. Finalita", bullets: ["Fornire funzioni core", "Salvare impostazioni locali", "Gestire richieste di supporto"] },
        { id: "third-party", title: "5. Servizi di terze parti", bullets: ["Possibile apertura di servizi Apple", "Nessun SDK pubblicitario di terze parti nella versione attuale"] },
        { id: "storage", title: "6. Archiviazione e cancellazione", bullets: ["Impostazioni salvate localmente", "Reset in app o disinstallazione", "Nessuna conservazione audio permanente lato sviluppatore"] },
        { id: "security", title: "7. Sicurezza", bullets: ["Minimizzazione dei dati", "Preferenza per elaborazione locale", "Aggiornamenti regolari di stabilita"] },
        { id: "children", title: "8. Minori", paragraphs: ["L'app non e progettata per raccogliere intenzionalmente dati personali di minori."] },
        { id: "region", title: "9. Regioni", paragraphs: ["Distribuzione globale; eventuali cambi su trasferimenti transfrontalieri saranno comunicati."] },
        { id: "label-map", title: "10. Etichette App Store", bullets: ["Le etichette devono riflettere il comportamento reale", "Aggiornare prima di introdurre account/cloud"] },
        { id: "changes", title: "11. Aggiornamenti", paragraphs: ["La policy verra aggiornata quando cambiano funzioni o trattamento dati."] },
        { id: "contact", title: "12. Contatto", paragraphs: ["Richieste privacy: augment_idylls.3u@icloud.com"] }
      ]
    },
    guide: {
      kicker: "Guide",
      title: "Guida utente",
      subtitle: "Configurazione rapida, flusso di accordatura, raccomandazioni prestazionali e troubleshooting.",
      effectiveLabel: "Versione",
      updatedLabel: "Aggiornato",
      sidebarTitle: "Guida",
      sections: [
        { id: "audience", title: "1. Scenari supportati", bullets: ["Pratica quotidiana", "Controllo rapido pre-prova", "Strumenti e voce"] },
        { id: "features", title: "2. Panoramica funzioni", bullets: ["Metronomo", "Accordatore", "Frequenza standard", "Trasposizione"] },
        { id: "quick-start", title: "3. Avvio rapido", ordered: ["Concedi permesso microfono", "Imposta frequenza e trasposizione", "Mantieni suono stabile", "Regola verso il centro"] },
        { id: "metronome", title: "4. Suggerimenti metronomo", bullets: ["Aumenta il tempo gradualmente", "Stabilizza il pulse prima", "Volume moderato in sessioni lunghe"] },
        { id: "tuner", title: "5. Suggerimenti accordatore", bullets: ["Ambiente piu silenzioso possibile", "Suono continuo e stabile", "Distanza fonte-microfono coerente"] },
        { id: "freq-trans", title: "6. Frequenza standard e trasposizione", paragraphs: ["A4=440Hz e il riferimento comune; alcuni ensemble usano 442Hz.", "Attiva la trasposizione in base alla tonalita dello strumento."] },
        { id: "workflow", title: "7. Flusso consigliato", ordered: ["Accorda", "Allena il ritmo", "Ricontrolla senza dipendere dal feedback visivo"] },
        { id: "latency", title: "8. Latenza e precisione", bullets: ["Rumore ambiente puo sembrare ritardo", "La risposta microfono varia per dispositivo", "Attacco e sustain costanti migliorano la stabilita"] },
        { id: "performance", title: "9. Batteria e prestazioni", bullets: ["Riduci luminosita", "Limita app pesanti in background", "Fai pause se il dispositivo scalda"] },
        { id: "accessibility", title: "10. Accessibilita", bullets: ["Regola dimensione testo e contrasto", "Usa anche valori numerici oltre ai colori"] },
        { id: "troubleshooting", title: "11. Risoluzione problemi", bullets: ["Nessun rilevamento: verifica permesso microfono", "Lettura instabile: riduci rumore", "Nessun effetto dopo modifica: riavvia/reset"] },
        { id: "limits", title: "12. Limiti noti e feedback", paragraphs: ["Attacchi molto brevi, rumore estremo o input troppo basso possono ridurre la stabilita."], code: "Template feedback\n- Modello dispositivo:\n- Versione iOS:\n- Schermata (Metronomo/Accordatore):\n- Passi di riproduzione:\n- Atteso vs reale:\n- Video/audio (opzionale):" }
      ]
    }
  },
  ko: {
    common: {
      topBrand: "SimpleTick",
      topLinks: [],
      docTitle: "SimpleTick",
      docSubTitle: "",
      languageLabel: "언어",
      sidebarBack: "< 문서 홈으로",
      sidebarFilterPlaceholder: "필터",
      onThisPage: "이 페이지",
      docsGroupTitle: "핵심 문서",
      quickGroupTitle: "배포 및 컴플라이언스",
      footer: "기술 또는 비즈니스 문의"
    },
    home: {
      kicker: "Framework",
      title: "SimpleTick",
      subtitle: "악기와 보컬 연습을 위한 메트로놈/튜너 앱으로 빠른 반응과 안정적인 피드백을 제공합니다.",
      effectiveLabel: "시행",
      updatedLabel: "업데이트",
      sidebarTitle: "SimpleTick",
      navGroups: [
        {
          title: "핵심 문서",
          items: [
            { type: "link", label: "개인정보 처리방침", href: "./privacy-policy.html" },
            { type: "link", label: "사용 설명서", href: "./user-guide.html" }
          ]
        },
        {
          title: "배포 및 컴플라이언스",
          items: [
            { type: "anchor", label: "App Store 체크리스트", id: "release-checklist" },
            { type: "anchor", label: "배포 정보", id: "publishing-info" }
          ]
        }
      ],
      cards: [
        { title: "개인정보 처리방침", desc: "권한, 데이터 처리, 제3자 링크, 보관 기간, 사용자 권리를 다룹니다.", href: "./privacy-policy.html" },
        { title: "사용 설명서", desc: "메트로놈/튜너 사용 흐름, 기준 주파수, 이조, 안정화 팁, 문제 해결을 제공합니다.", href: "./user-guide.html" }
      ],
      checklistTitle: "App Store 체크리스트",
      checklist: [
        "App Store 개인정보 라벨과 이 문서 내용을 일치시킵니다.",
        "고정된 공개 URL(`/privacy-policy.html`)을 사용합니다.",
        "계정/클라우드/분석 기능 추가 전 정책과 라벨을 갱신합니다.",
        "튜너 주요 변경 후 마이크 권한 안내 문구를 재검토합니다."
      ],
      infoTitle: "배포 정보",
      infoItems: [
        { label: "지원 언어", value: "zh-Hans, English, Deutsch, Français, Italiano, 한국어" },
        { label: "Privacy URL", value: "/privacy-policy.html" },
        { label: "Guide URL", value: "/user-guide.html" },
        { label: "지원 메일", value: CONTACT_EMAIL }
      ]
    },
    privacy: {
      kicker: "Legal",
      title: "개인정보 처리방침",
      subtitle: "SimpleTick가 어떤 데이터를 처리하는지, 목적과 사용자 선택권을 설명합니다.",
      effectiveLabel: "시행",
      updatedLabel: "업데이트",
      sidebarTitle: "개인정보",
      sections: [
        { id: "scope", title: "1. 적용 범위", paragraphs: ["본 정책은 SimpleTick iOS 앱과 문서 페이지에 적용됩니다."] },
        { id: "data", title: "2. 처리 데이터", bullets: ["튜너 실시간 분석용 마이크 오디오(기기 내 처리)", "기준 주파수/이조/화면 등 로컬 설정", "사용자가 자발적으로 보낸 피드백 메일"] },
        { id: "permissions", title: "3. 권한", bullets: ["튜너 모드에서 마이크 권한 필요", "메일/App Store 이동은 사용자 동작 시에만 실행"] },
        { id: "purpose", title: "4. 처리 목적", bullets: ["핵심 기능 제공", "로컬 설정 유지", "사용자 요청 지원 처리"] },
        { id: "third-party", title: "5. 제3자 서비스", bullets: ["Apple 서비스 페이지가 열릴 수 있음", "현재 버전은 제3자 광고 SDK 미포함"] },
        { id: "storage", title: "6. 저장/삭제", bullets: ["설정은 기기에 로컬 저장", "앱 내 초기화 또는 삭제로 제거 가능", "개발자 서버에 오디오를 상시 저장하지 않음"] },
        { id: "security", title: "7. 보안", bullets: ["데이터 최소화 원칙 적용", "온디바이스 처리 우선", "정기 업데이트로 안정성/보안 개선"] },
        { id: "children", title: "8. 아동", paragraphs: ["아동의 개인정보를 의도적으로 수집하도록 설계되지 않았습니다."] },
        { id: "region", title: "9. 지역 및 이전", paragraphs: ["글로벌 배포 앱이며, 향후 국외 이전이 생기면 정책에 명시합니다."] },
        { id: "label-map", title: "10. App Store 라벨 정합성", bullets: ["실제 SDK 동작과 라벨은 일치해야 함", "계정/클라우드 기능 추가 시 선갱신 필요"] },
        { id: "changes", title: "11. 정책 변경", paragraphs: ["데이터 처리 방식 변경 시 본 문서를 업데이트하고 날짜를 갱신합니다."] },
        { id: "contact", title: "12. 문의", paragraphs: ["개인정보 문의: augment_idylls.3u@icloud.com"] }
      ]
    },
    guide: {
      kicker: "Guide",
      title: "사용 설명서",
      subtitle: "설정 방법, 튜닝 흐름, 성능 권장사항, 문제 해결 및 알려진 제한을 제공합니다.",
      effectiveLabel: "버전",
      updatedLabel: "업데이트",
      sidebarTitle: "사용 설명서",
      sections: [
        { id: "audience", title: "1. 사용 시나리오", bullets: ["일상 연습", "리허설 전 빠른 점검", "악기와 보컬 훈련"] },
        { id: "features", title: "2. 기능 개요", bullets: ["메트로놈", "튜너", "기준 주파수", "이조 지원"] },
        { id: "quick-start", title: "3. 빠른 시작", ordered: ["튜너 사용 시 마이크 권한 허용", "기준 주파수/이조 설정", "안정적인 발음 유지", "중앙과 녹색 범위로 미세 조정"] },
        { id: "metronome", title: "4. 메트로놈 팁", bullets: ["템포를 작은 단위로 점진 상승", "복잡도보다 펄스 안정 우선", "장시간 연습 시 볼륨 절제"] },
        { id: "tuner", title: "5. 튜너 팁", bullets: ["가능하면 조용한 환경 사용", "지속적이고 안정적인 발음", "음원-마이크 거리 일정하게 유지"] },
        { id: "freq-trans", title: "6. 기준 주파수/이조", paragraphs: ["기본 기준은 A4=440Hz이며, 합주 환경에 따라 442Hz를 사용할 수 있습니다.", "악기 조성에 맞게 이조 옵션을 설정하세요."] },
        { id: "workflow", title: "7. 권장 연습 흐름", ordered: ["먼저 튜닝", "메트로놈으로 리듬 훈련", "시각 의존을 줄여 재검증"] },
        { id: "latency", title: "8. 지연과 정확도", bullets: ["환경 소음은 지연처럼 느껴질 수 있음", "기기별 마이크 응답 차이 존재", "일정한 어택/서스테인이 안정도 향상"] },
        { id: "performance", title: "9. 배터리/성능", bullets: ["밝기 조절", "백그라운드 고부하 앱 최소화", "발열 시 잠시 휴식"] },
        { id: "accessibility", title: "10. 접근성", bullets: ["시스템 글자 크기/대비 조정", "색상뿐 아니라 수치도 함께 확인"] },
        { id: "troubleshooting", title: "11. 문제 해결", bullets: ["감지 안 됨: 마이크 권한 확인", "출렁임 심함: 소음 환경 점검", "설정 반영 안 됨: 재실행/초기화"] },
        { id: "limits", title: "12. 알려진 제한 및 피드백", paragraphs: ["매우 짧은 어택, 극심한 소음, 매우 작은 입력은 안정도를 낮출 수 있습니다."], code: "피드백 템플릿\n- 기기 모델:\n- iOS 버전:\n- 화면(메트로놈/튜너):\n- 재현 단계:\n- 기대값 vs 실제값:\n- 영상/음성 첨부(선택):" }
      ]
    }
  }
};

function normalizeLang(raw) {
  if (!raw) return null;
  const val = String(raw).toLowerCase();
  if (val.startsWith("zh")) return "zh-Hans";
  if (val.startsWith("en")) return "en";
  if (val.startsWith("de")) return "de";
  if (val.startsWith("fr")) return "fr";
  if (val.startsWith("it")) return "it";
  if (val.startsWith("ko")) return "ko";
  return null;
}

function detectLang() {
  const url = new URL(window.location.href);
  const fromQuery = normalizeLang(url.searchParams.get("lang"));
  if (fromQuery) return fromQuery;

  const fromStorage = normalizeLang(localStorage.getItem("docs_lang"));
  if (fromStorage) return fromStorage;

  const navList = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
  for (const lang of navList) {
    const found = normalizeLang(lang);
    if (found) return found;
  }

  return "zh-Hans";
}

function setLangInUrl(lang) {
  const url = new URL(window.location.href);
  url.searchParams.set("lang", lang);
  window.history.replaceState({}, "", url.toString());
}

function preserveLangInLinks(lang) {
  document.querySelectorAll("a[data-preserve-lang='1']").forEach((anchor) => {
    const raw = anchor.getAttribute("href");
    if (!raw) return;
    const url = new URL(raw, window.location.href);
    url.searchParams.set("lang", lang);
    anchor.setAttribute("href", `${url.pathname}${url.search}${url.hash}`);
  });
}

function byId(id) {
  return document.getElementById(id);
}

function setText(id, value) {
  const el = byId(id);
  if (el) el.textContent = value;
}

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (typeof text === "string") el.textContent = text;
  return el;
}

function renderTop(common) {
  const links = byId("global-links");
  if (links) {
    links.innerHTML = "";
    if (Array.isArray(common.topLinks) && common.topLinks.length > 0) {
      common.topLinks.forEach((name) => {
        const a = createEl("a", "", name);
        a.href = "#";
        links.appendChild(a);
      });
      links.style.display = "flex";
    } else {
      links.style.display = "none";
    }
  }

  setText("top-brand", common.topBrand);
  setText("doc-title", common.docTitle);
  const subtitle = byId("doc-subtitle");
  if (subtitle) {
    subtitle.textContent = common.docSubTitle || "";
    subtitle.style.display = common.docSubTitle ? "inline" : "none";
  }
  setText("language-label", common.languageLabel);
}

function renderSidebar(page, common, pageData, lang) {
  const back = byId("sidebar-back");
  const filter = byId("sidebar-filter");
  const title = byId("sidebar-title");
  const nav = byId("sidebar-nav");

  if (!nav || !title || !back || !filter) return;

  title.textContent = pageData.sidebarTitle || common.docsGroupTitle;
  back.textContent = common.sidebarBack;
  back.style.display = page === "home" ? "none" : "inline-flex";
  filter.placeholder = common.sidebarFilterPlaceholder;

  nav.innerHTML = "";

  if (page === "home") {
    filter.style.display = "none";

    (pageData.navGroups || []).forEach((group) => {
      const linkItems = (group.items || []).filter((item) => item.type === "link");
      if (linkItems.length === 0) return;

      const groupWrap = createEl("div", "sidebar-group", "");
      groupWrap.appendChild(createEl("div", "sidebar-group-title", group.title));

      linkItems.forEach((item) => {
        const anchor = createEl("a", "sidebar-nav-item", item.label);
        anchor.href = item.href;
        anchor.setAttribute("data-preserve-lang", "1");

        groupWrap.appendChild(anchor);
      });

      nav.appendChild(groupWrap);
    });
  } else {
    filter.style.display = "block";
    const groupWrap = createEl("div", "sidebar-group", "");
    groupWrap.appendChild(createEl("div", "sidebar-group-title", common.onThisPage));

    (pageData.sections || []).forEach((section, idx) => {
      const anchor = createEl("a", "sidebar-nav-item", section.title);
      if (idx === 0) anchor.classList.add("active");
      anchor.href = `#${section.id}`;
      groupWrap.appendChild(anchor);
    });

    nav.appendChild(groupWrap);
  }

  filter.value = "";
  filter.oninput = () => {
    const q = filter.value.trim().toLowerCase();
    nav.querySelectorAll(".sidebar-nav-item").forEach((item) => {
      const txt = item.textContent.toLowerCase();
      item.style.display = !q || txt.includes(q) ? "block" : "none";
    });
  };

  preserveLangInLinks(lang);
}

function renderHero(pageData) {
  setText("hero-kicker", pageData.kicker || "");
  setText("hero-title", pageData.title || "");
  setText("hero-subtitle", pageData.subtitle || "");

  const effective = byId("hero-meta-effective");
  const updated = byId("hero-meta-updated");

  if (effective) {
    const text = pageData.effectiveLabel ? `${pageData.effectiveLabel}: ${LAST_UPDATED}` : "";
    effective.textContent = text;
    effective.style.display = text ? "inline" : "none";
  }

  if (updated) {
    const text = pageData.updatedLabel ? `${pageData.updatedLabel}: ${LAST_UPDATED}` : "";
    updated.textContent = text;
    updated.style.display = text ? "inline" : "none";
  }
}

function renderHome(root, pageData) {
  root.innerHTML = "";

  const cardsSection = createEl("section", "content-section", "");
  cardsSection.appendChild(createEl("h2", "", pageData.cardsTitle || "SimpleTick"));

  const cardGrid = createEl("div", "card-grid", "");
  (pageData.cards || []).forEach((card) => {
    const anchor = createEl("a", "doc-card", "");
    anchor.href = card.href;
    anchor.setAttribute("data-preserve-lang", "1");

    anchor.appendChild(createEl("h3", "", card.title));
    anchor.appendChild(createEl("p", "", card.desc));

    cardGrid.appendChild(anchor);
  });
  cardsSection.appendChild(cardGrid);
  root.appendChild(cardsSection);

  const infoSection = createEl("section", "content-section", "");
  infoSection.id = "publishing-info";
  infoSection.appendChild(createEl("h2", "", pageData.infoTitle || "Info"));

  const infoGrid = createEl("div", "info-list", "");
  (pageData.infoItems || []).forEach((item) => {
    const box = createEl("div", "info-item", "");
    box.appendChild(createEl("div", "label", item.label));
    box.appendChild(createEl("div", "value", item.value));
    infoGrid.appendChild(box);
  });

  infoSection.appendChild(infoGrid);
  root.appendChild(infoSection);
}

function renderDocument(root, pageData) {
  root.innerHTML = "";

  (pageData.sections || []).forEach((section) => {
    const sec = createEl("section", "content-section", "");
    sec.id = section.id;
    sec.appendChild(createEl("h2", "", section.title));

    (section.paragraphs || []).forEach((p) => {
      sec.appendChild(createEl("p", "", p));
    });

    if (section.ordered && section.ordered.length) {
      const ol = createEl("ol", "", "");
      section.ordered.forEach((txt) => ol.appendChild(createEl("li", "", txt)));
      sec.appendChild(ol);
    }

    if (section.bullets && section.bullets.length) {
      const ul = createEl("ul", "", "");
      section.bullets.forEach((txt) => ul.appendChild(createEl("li", "", txt)));
      sec.appendChild(ul);
    }

    if (section.code) {
      sec.appendChild(createEl("pre", "code-block", section.code));
    }

    root.appendChild(sec);
  });
}

function renderFooter(common) {
  const footer = byId("footer-text");
  if (!footer) return;

  footer.innerHTML = "";
  footer.appendChild(document.createTextNode(`${common.footer} `));

  const mail = createEl("a", "", CONTACT_EMAIL);
  mail.href = `mailto:${CONTACT_EMAIL}`;
  footer.appendChild(mail);
}

function renderPage(lang) {
  const page = document.body.getAttribute("data-page") || "home";
  const dict = CONTENT[lang] || CONTENT["zh-Hans"];
  const common = dict.common;
  const pageData = dict[page];

  if (!pageData) return;

  renderTop(common);
  renderSidebar(page, common, pageData, lang);
  renderHero(pageData);

  const root = byId("article-root");
  if (!root) return;

  if (page === "home") {
    renderHome(root, pageData, common);
  } else {
    renderDocument(root, pageData);
  }

  renderFooter(common);
  preserveLangInLinks(lang);
}

function initLanguagePicker(lang) {
  const picker = byId("lang-picker");
  if (!picker) return;

  picker.innerHTML = "";
  SUPPORTED_LANGS.forEach((l) => {
    const option = createEl("option", "", LANG_LABELS[l] || l);
    option.value = l;
    picker.appendChild(option);
  });

  picker.value = lang;

  picker.onchange = () => {
    const next = normalizeLang(picker.value) || "zh-Hans";
    localStorage.setItem("docs_lang", next);
    setLangInUrl(next);
    renderPage(next);
  };
}

function init() {
  const lang = detectLang();
  localStorage.setItem("docs_lang", lang);
  setLangInUrl(lang);
  initLanguagePicker(lang);
  renderPage(lang);
}

document.addEventListener("DOMContentLoaded", init);
