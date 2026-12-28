export const languages = { ru: "Русский", en: "English" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "ru";

export const mail = { support: "breeze@getfoehn.com", abuse: "stormwatch@getfoehn.com" } as const;

/** Prefix a site path with the configured base and language. */
export function href(lang: Lang, path = "/"): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const prefix = lang === defaultLang ? "" : `/${lang}`;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${base}${prefix}${clean}`;
}

/** Path to a file in public/. */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}

export const ui = {
  ru: {
    title: "Foehn — приватный доступ в открытый интернет",
    description:
      "Foehn — частный и быстрый доступ к открытому интернету. Без журналов посещений, без лишних данных, без сложных настроек.",
    slogan: "Воздух находит путь",
    homeLabel: "Foehn — на главную",
    nav: { how: "Как подключиться", principles: "Принципы", faq: "Вопросы", guides: "Инструкции" },
    eyebrow: "Сейчас по приглашениям",
    lead: "Частный и быстрый доступ к открытому интернету. Без журналов посещений, без лишних данных, без сложных настроек.",
    ctaPrimary: "Как подключиться",
    ctaSecondary: "Что мы не храним",
    features: [
      {
        title: "Незаметно",
        text: "Соединение выглядит как обычный защищённый трафик к популярным сайтам. Ничего лишнего, что можно заметить со стороны.",
      },
      {
        title: "Быстро",
        text: "Несколько локаций и автоматический выбор лучшей. Если одна станет недоступна, приложение незаметно переключится на другую.",
      },
      {
        title: "Приватно",
        text: "Мы не записываем, какие сайты вы открываете. Видим объём трафика по локациям и время последнего подключения. Ни имя, ни телефон не нужны.",
      },
    ],
    howTitle: "Как подключиться",
    steps: [
      {
        title: "Получите приглашение",
        text: "Сейчас Foehn работает по приглашениям. Вместе с ним вы получите личную ссылку подписки.",
      },
      {
        title: "Установите приложение",
        text: "Поставьте сразу два из списка ниже, основное и запасное: если одно пропадёт из магазина или перестанет работать, второе уже будет под рукой. Не знаете, что выбрать, берите Karing и Clash Mi: они есть на всех платформах.",
      },
      {
        title: "Добавьте подписку",
        text: "Вставьте ссылку или отсканируйте QR-код в приложении, выберите сервер и подключитесь. Обновления приходят сами.",
      },
    ],
    appsTitle: "Приложения",
    appsHead: ["Приложение", "iOS / macOS", "Android", "Windows / Linux"],
    appsNote: "Ссылки ведут на официальные страницы приложений. Мы не распространяем приложения сами.",
    guideLink: "Инструкция",
    iosLimitedNote: "На iOS доступно не во всех регионах.",
    principlesTitle: "Принципы",
    principles: [
      {
        title: "Нет журналов посещений.",
        text: "Серверы не записывают, какие сайты вы открываете. Для работы подписки сохраняются объём трафика и время последнего подключения.",
      },
      { title: "Минимум данных.", text: "Для доступа достаточно ссылки подписки. Мы не спрашиваем имя, телефон или почту." },
      {
        title: "Серверы без памяти.",
        text: "Рабочие данные на серверах живут только в оперативной памяти и исчезают при перезапуске.",
      },
      { title: "Открытые технологии.", text: "Мы используем открытые, проверенные сообществом протоколы и приложения." },
    ],
    faqTitle: "Вопросы",
    faq: [
      { q: "Это бесплатно?", a: "Сейчас идёт обкатка: доступ по приглашениям и бесплатный." },
      {
        q: "Нужна ли регистрация?",
        a: "Нет. Всё, что нужно, — это ваша личная ссылка подписки. Не передавайте её другим людям.",
      },
      {
        q: "Что делать, если не работает?",
        a: "Обновите приложение и подписку в нём, затем подключитесь заново. Чаще всего этого достаточно. Разбор ошибок есть в «Инструкциях», на странице «Если не работает».",
        contact: "Не помогло — напишите нам:",
      },
      {
        q: "Почему Foehn?",
        a: "Фён — тёплый ветер, который переваливает через горы и спускается в долины. Горы ему не помеха.",
      },
    ],
    guidesTitle: "Инструкции",
    backHome: "← На главную",
    supportLabel: "Поддержка",
    abuseLabel: "Жалобы",
    footerNote: "Фён — тёплый ветер с гор",
  },
  en: {
    title: "Foehn — private access to the open internet",
    description:
      "Foehn is private, fast access to the open internet. No browsing logs, no unnecessary data, no complicated setup.",
    slogan: "Air finds a way",
    homeLabel: "Foehn — home",
    nav: { how: "Get connected", principles: "Principles", faq: "FAQ", guides: "Guides" },
    eyebrow: "Invite only for now",
    lead: "Private, fast access to the open internet. No browsing logs, no unnecessary data, no complicated setup.",
    ctaPrimary: "Get connected",
    ctaSecondary: "What we don't keep",
    features: [
      {
        title: "Unnoticed",
        text: "Your connection looks like ordinary encrypted traffic to popular websites. Nothing that stands out from the outside.",
      },
      {
        title: "Fast",
        text: "Several locations and automatic selection of the best one. If one becomes unavailable, the app quietly switches to another.",
      },
      {
        title: "Private",
        text: "We don't record which sites you open. We do see traffic volume per location and when you last connected. No name or phone number required.",
      },
    ],
    howTitle: "Get connected",
    steps: [
      {
        title: "Get an invite",
        text: "Foehn is invite only for now. Along with the invite you'll receive your personal subscription link.",
      },
      {
        title: "Install an app",
        text: "Install two from the list below, a main one and a spare: if one disappears from the store or stops working, the other is already there. If unsure, pick Karing and Clash Mi: both are available on every platform.",
      },
      {
        title: "Add the subscription",
        text: "Paste the link or scan the QR code in the app, choose a server and connect. Updates arrive automatically.",
      },
    ],
    appsTitle: "Apps",
    appsHead: ["App", "iOS / macOS", "Android", "Windows / Linux"],
    appsNote: "Links lead to the apps' official pages. We don't distribute the apps ourselves.",
    guideLink: "Guide",
    iosLimitedNote: "On iOS, not available in every region.",
    principlesTitle: "Principles",
    principles: [
      {
        title: "No browsing logs.",
        text: "Our servers don't record which sites you open. To run your subscription we keep traffic volume and the time of your last connection.",
      },
      { title: "Minimal data.", text: "A subscription link is all you need. We don't ask for your name, phone or email." },
      { title: "Amnesic servers.", text: "Working data on our servers lives only in RAM and disappears on restart." },
      { title: "Open technology.", text: "We use open, community-reviewed protocols and apps." },
    ],
    faqTitle: "FAQ",
    faq: [
      { q: "Is it free?", a: "We're in a trial period: access is invite only and free." },
      { q: "Do I need to sign up?", a: "No. All you need is your personal subscription link. Don't share it with others." },
      {
        q: "What if it doesn't work?",
        a: "Update the app and the subscription in it, then connect again. That's usually enough. Errors are explained under “Guides”, on the “Troubleshooting” page.",
        contact: "Still stuck? Write to us:",
      },
      {
        q: "Why Foehn?",
        a: "Foehn is a warm wind that crosses mountain ridges and descends into the valleys. Mountains don't stop it.",
      },
    ],
    guidesTitle: "Guides",
    backHome: "← Back to home",
    supportLabel: "Support",
    abuseLabel: "Abuse",
    footerNote: "Foehn — a warm wind off the mountains",
  },
} as const;

// `iosLimited`: missing from the App Store in some regions.
export const apps = [
  { name: "Karing", url: "https://karing.app/download", guide: "karing", platforms: [true, true, true], iosLimited: false },
  { name: "Clash Mi", url: "https://clashmi.app/download", guide: "clashmi", platforms: [true, true, true], iosLimited: false },
  { name: "sing-box", url: "https://sing-box.sagernet.org/clients/", guide: "singbox", platforms: [true, true, false], iosLimited: false },
  { name: "Shadowrocket", url: "https://apps.apple.com/app/id932747118", guide: "shadowrocket", platforms: [true, false, false], iosLimited: false },
  { name: "Hiddify", url: "https://hiddify.com/", guide: "hiddify", platforms: [true, true, true], iosLimited: true },
  { name: "Happ", url: "https://www.happ.su/", guide: "happ", platforms: [true, true, true], iosLimited: true },
  { name: "Streisand", url: "https://apps.apple.com/app/streisand/id6450534064", guide: "streisand", platforms: [true, false, false], iosLimited: true },
] as const;
