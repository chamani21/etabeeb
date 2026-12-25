/**
 * Public-site copy for every language. Facts (fee, doctor, credentials,
 * address, WhatsApp number) are the same in every locale — change them here once.
 */
export const locales = ['ps', 'fa', 'ur', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'ps'
export const nonDefaultLocales = locales.filter((l) => l !== defaultLocale)

export const WHATSAPP_NUMBER = '923100006526'
export const WHATSAPP_DISPLAY = '+92 310 0006526'
export const APP_LOGIN_URL = 'https://app.etabeeb.online/login'

/** Public origin and base path (base path is empty once Caddy serves the site at the root). */
export const SITE_ORIGIN = (process.env.NEXT_PUBLIC_SITE_ORIGIN ?? 'https://etabeeb.online').replace(/\/+$/, '')
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/+$/, '')
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`

export type Page = '' | 'privacy' | 'doctor'

export function localePath(locale: Locale, page: Page = ''): string {
  const parts = [locale === defaultLocale ? '' : locale, page].filter(Boolean)
  return parts.length ? `/${parts.join('/')}` : '/'
}

export function whatsappUrl(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

export interface JourneyStep {
  title: string
  summary: string
  preview: string
}

export interface SiteContent {
  locale: Locale
  dir: 'rtl' | 'ltr'
  ogLocale: string
  languageName: string
  digits: string[]
  meta: { title: string; description: string }
  brand: { name: string; tagline: string; logoAlt: string; homeLabel: string }
  nav: { how: string; doctor: string; purpose: string; faq: string; main: string; sections: string; open: string; close: string; languages: string }
  wa: { prefill: string; headerCta: string; headerLabel: string; heroCta: string; doctorCta: string; feeCta: string; lastCta: string; mobileCta: string }
  hero: {
    eyebrow: string; title: string; description: string; secondary: string; hint: string; location: string
    mockupTag: string; platform: string; doctorName: string; clinicShort: string; patient: string; patientAria: string
    portraitAlt: string; caption: string
  }
  trust: { label: string; items: [string, string, string] }
  journey: {
    eyebrow: string; title: string; intro: string; group: string; step: string; stepOf: string
    prev: string; next: string; previewLabel: string; previewNote: string; phoneAria: string; phoneStatus: string; phoneDate: string
    steps: JourneyStep[]
    chat: {
      hello: string; askName: string; name: string
      thanks: string; report: string; reportSub: string; oldRx: string; oldRxSub: string
      feeLabel: string; feeAmount: string; feeAlt: string; feeReply: string; feeConfirmed: string
      timeTitle: string; timeText: string; timeReply: string
      miniAlt: string; miniPlatform: string; miniConfirm: string
      rxTitle: string; rxSub: string; rxReply: string; rxVia: string
    }
  }
  doctor: { eyebrow: string; title: string; alt: string; clinic: string; name: string; credentials: string[]; bio: string; topicsTitle: string; topics: string[] }
  mission: { eyebrow: string; title: string; body: string; signature: string }
  fee: { eyebrow: string; amount: string; alternate: string; note: string }
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] }
  emergency: { title: string; body: string }
  last: { title: string; body: string }
  footer: { tagline: string; contactTitle: string; address: string; phoneLabel: string; links: string; privacy: string; staff: string; copyright: string }
  privacy: { title: string; description: string; updated: string; back: string; sections: { h: string; p: string[] }[] }
  prepare: { eyebrow: string; title: string; intro: string; items: string[] }
  profile: {
    navLabel: string; title: string; description: string; lead: string
    languagesTitle: string; languages: string
    helpsTitle: string; inPersonTitle: string; inPerson: string[]
    clinicTitle: string; cta: string
  }
}

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']
const EN_DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']

const ps: SiteContent = {
  locale: 'ps',
  dir: 'rtl',
  ogLocale: 'ps_AF',
  languageName: 'پښتو',
  digits: FA_DIGITS,
  meta: {
    title: 'ای طبیب | له خپل ځایه په پښتو طبي مشوره',
    description:
      'ای طبیب د کوژک اسپیشلسټ کلینک، چمن یو خدمت دی. له ډاکټر جلال الدین سره په پښتو د انلاین طبي مشورې لپاره په واټس‌اپ اړیکه ونیسئ. فیس ۲۰۰ افغانۍ.',
  },
  brand: { name: 'ای طبیب', tagline: 'د کوژک کلینک خدمت · چمن', logoAlt: 'د ای طبیب رسمي لوگو', homeLabel: 'ای طبیب، سرپاڼه' },
  nav: { how: 'څنګه کار کوي؟', doctor: 'ستاسو ډاکټر', purpose: 'زموږ موخه', faq: 'عامې پوښتنې', main: 'اصلي برخې', sections: 'د پاڼې برخې', open: 'مینو پرانیزئ', close: 'مینو وتړئ', languages: 'ژبه' },
  wa: {
    prefill: 'سلام، زه د ای طبیب له لارې طبي مشوره غواړم.\nد ناروغ نوم: \nعمر: \nاصلي ستونزه: \nله کومه ځایه: ',
    headerCta: 'په واټس‌اپ اړیکه',
    headerLabel: 'په واټس‌اپ اړیکه نیول',
    heroCta: 'مشوره پیل کړئ',
    doctorCta: 'له ډاکټر سره د مشورې په اړه پوښتنه وکړئ',
    feeCta: 'د فیس په اړه پوښتنه وکړئ',
    lastCta: 'په واټس‌اپ مشوره پیل کړئ',
    mobileCta: 'په واټس‌اپ مشوره پیل کړئ',
  },
  hero: {
    eyebrow: 'له چمنه، زموږ د خلکو لپاره',
    title: 'ستاسو ډاکټر، ستاسو په ژبه، ستاسو له خپل ځایه.',
    description: 'که کلینک ته راتګ درته ستونزمن وي، ای طبیب د واټس‌اپ له لارې له ډاکټر جلال الدین سره د پښتو طبي مشورې اړیکه برابروي.',
    secondary: 'کړنلاره وګورئ',
    hint: 'په واټس‌اپ کې نوم ولیکئ؛ استازی به پاتې ګامونه درسره بشپړ کړي.',
    location: 'د کوژک اسپیشلسټ کلینک، چمن',
    mockupTag: 'انځوریزه بېلګه',
    platform: 'د eTabeeb مشورې پاڼه',
    doctorName: 'ډاکټر جلال الدین',
    clinicShort: 'د کوژک اسپیشلسټ کلینک · چمن',
    patient: 'تمثیلي ناروغ',
    patientAria: 'د ناروغ تمثیلي انځور',
    portraitAlt: 'ډاکټر جلال الدین په سپین کلینیکي چپنه کې',
    caption: 'واټس‌اپ پیغام او د مشورې لینک رسوي؛ ویډیويي اړیکه د eTabeeb په پاڼه کې کېږي.',
  },
  trust: { label: 'د خدمت لنډ معلومات', items: ['یوه واټس‌اپ شمېره', 'په خپله پښتو ژبه', 'له چمنه د کلینک خدمت'] },
  journey: {
    eyebrow: 'له لومړي پیغامه تر نسخې پورې',
    title: 'ستاسو مشوره څنګه ترسره کېږي؟',
    intro: 'هر ګام روښانه دی؛ د وخت او ورکړې په اړه له استازي سره خبرې وکړئ.',
    group: 'د مشورې شپږ پړاوونه',
    step: 'پړاو {n}',
    stepOf: 'پړاو {n} له {t} څخه',
    prev: 'مخکینی ګام',
    next: 'بل ګام',
    previewLabel: 'په واټس‌اپ کې د خبرو انځوریزه بېلګه',
    previewNote: 'دا یوازې د بهیر د تشریح لپاره تمثیلي انځورونه دي.',
    phoneAria: 'د {p} انځوریزه بېلګه',
    phoneStatus: 'انځوریزه بېلګه',
    phoneDate: 'د مشورې بهیر',
    steps: [
      { title: 'په واټس‌اپ پیغام واستوئ', summary: 'د ناروغ نوم ولیکئ؛ د واټس‌اپ شمېره مو له پیغام سره پېژندل کېږي.', preview: 'لومړی پیغام' },
      { title: 'استازی معلومات بشپړوي', summary: 'استازی اړین معلومات اخلي او زاړه راپورونه یا نسخې ترلاسه کوي.', preview: 'معلومات او فایلونه' },
      { title: 'د فیس لاره تایید کړئ', summary: 'فیس او د پیسو ورکړې لاره له استازي سره تایید کړئ؛ استازی د ورکړې ترلاسه کېدل هم درسره روښانوي.', preview: 'د ورکړې تایید' },
      { title: 'د مشورې وخت تاییدېږي', summary: 'ډاکټر د مشورې وخت تاییدوي او استازی یې درته په واټس‌اپ کې لېږي.', preview: 'د وخت خبرتیا' },
      { title: 'په ټاکلي وخت مشوره وکړئ', summary: 'د eTabeeb د مشورې لینک پرانیزئ او له ډاکټر سره خبرې وکړئ. زنګ د eTabeeb پاڼه کې کېږي.', preview: 'د مشورې لینک' },
      { title: 'نسخه په واټس‌اپ کې ترلاسه کړئ', summary: 'ډاکټر مشوره بشپړوي او نسخه مو د واټس‌اپ له لارې درلېږي.', preview: 'د نسخې خبر' },
    ],
    chat: {
      hello: 'سلام، د مشورې لپاره اړیکه نیسم.', askName: 'مهرباني وکړئ د ناروغ نوم ولیکئ.', name: 'د ناروغ نوم',
      thanks: 'مننه. استازی به نور معلومات درسره بشپړ کړي.', report: 'پخوانی راپور', reportSub: 'د ناروغ له خوا رالېږل شوی فایل', oldRx: 'پخوانۍ نسخه', oldRxSub: 'د بیاکتنې لپاره',
      feeLabel: 'د مشورې فیس', feeAmount: '۲۰۰ افغانۍ', feeAlt: 'یا ۷۰۰ پاکستانۍ روپۍ', feeReply: 'د ورکړې لاره له استازي سره تایید کړئ.', feeConfirmed: 'د استازي له خوا تایید',
      timeTitle: 'د مشورې وخت تایید شو', timeText: 'وخت به په واټس‌اپ کې درولېږل شي.', timeReply: 'مهرباني وکړئ په تایید شوي وخت حاضر شئ.',
      miniAlt: 'د ډاکټر انځوریزه بېلګه', miniPlatform: 'د eTabeeb مشورې پاڼه', miniConfirm: 'د ټاکلي وخت مشوره',
      rxTitle: 'د مشورې نسخه', rxSub: 'د ډاکټر له خوا بشپړه شوه', rxReply: 'ستاسو نسخه دلته درولېږل شوه.', rxVia: 'د واټس‌اپ له لارې',
    },
  },
  doctor: {
    eyebrow: 'ستاسو ډاکټر',
    title: 'له ډاکټر جلال الدین سره خبرې وکړئ',
    alt: 'ډاکټر جلال الدین',
    clinic: 'د کوژک اسپیشلسټ کلینک، چمن',
    name: 'ډاکټر جلال الدین',
    credentials: ['ایم بي بي اېس', 'آر اېم پي', 'ایم ډي، داخله طب', 'په آغا خان پوهنتون کې د کورني طب روزنه'],
    bio: 'د خپلې روغتیا په اړه په پښتو خبرې وکړئ؛ خپلې نښې، پخواني راپورونه او نسخې له استازي سره شریکولی شئ.',
    topicsTitle: 'د مشورې موضوعات',
    topics: ['شکر او لوړ فشار', 'د مزمنو ناروغیو تعقیب', 'د معدې او ځیګر ستونزې', 'تنفسي ستونزې', 'اندېښنه او خپګان', 'دوهم طبي نظر'],
  },
  mission: {
    eyebrow: 'زموږ موخه',
    title: 'زموږ د خلکو لپاره روغتیا ته د رسېدو اسانه لار',
    body: 'ای طبیب د کوژک اسپیشلسټ کلینک، چمن یو خدمت دی. د افغانستان کورنیو، د لیرې کلیو اوسېدونکو او هغو خلکو ته د طبي مشورې زمینه برابروي چې سفر او لګښت ورته ستونزمن وي. که د پولې هغې غاړې ته یاست او چمن ته نه شئ راتلای، له خپل ځایه اړیکه نیولی شئ.',
    signature: 'د کوژک اسپیشلسټ کلینک · چمن',
  },
  fee: { eyebrow: 'د یوې مشورې فیس', amount: '۲۰۰ افغانۍ', alternate: 'یا ۷۰۰ پاکستانۍ روپۍ', note: 'د پیسو د ورکړې لاره او د مشورې وخت له استازي سره تایید کړئ. تر تایید مخکې پیسې مه لېږئ.' },
  faq: {
    eyebrow: 'لارښوونه',
    title: 'عامې پوښتنې',
    items: [
      { q: 'څنګه مشوره پیل کړم؟', a: 'په واټس‌اپ پیغام واستوئ او د ناروغ نوم ولیکئ. زموږ استازی به پاتې معلومات درسره بشپړ کړي.' },
      { q: 'ایا جلا اپلېکېشن ته اړتیا ده؟', a: 'د اړیکې او پیغامونو لپاره واټس‌اپ کارېږي. د ویډیو مشورې لینک د موبایل په وېب‌براوزر کې د eTabeeb د مشورې پاڼه پرانیزي.' },
      { q: 'پخواني راپورونه او نسخې څنګه شریک کړم؟', a: 'د راپورونو او پخوانیو نسخو روښانه عکسونه یا فایلونه په واټس‌اپ کې استازي ته ولېږئ؛ هغه به یې ډاکټر ته ورسوي.' },
      { q: 'فیس او د پیسو ورکړه څنګه تنظیمېږي؟', a: 'فیس ۲۰۰ افغانۍ یا ۷۰۰ پاکستانۍ روپۍ دی. د ورکړې لاره له استازي سره تایید کړئ؛ تر تایید مخکې پیسې مه لېږئ.' },
      { q: 'د مشورې وخت به کله معلومېږي؟', a: 'استازی معلومات بشپړوي، ډاکټر وخت تاییدوي او بیا به خبر درکړل شي. مشوره په تایید شوي وخت کې پیلېږي.' },
      { q: 'که انټرنېټ کمزوری وي څه وکړم؟', a: 'استازي ته مخکې ووایئ څو د اړیکې مناسب ډول درسره وڅېړي. د ویډیو یا غږ کیفیت د شبکې له حالت سره تړاو لري؛ کمزوري شبکې کې یوازې غږیزه مشوره هم کېدای شي.' },
      { q: 'زما معلومات څنګه ساتل کېږي؟', a: 'ستاسو معلومات یوازې د مشورې لپاره کارېږي او یوازې د کلینک کارکوونکي او ډاکټر یې لیدلی شي. د محرمیت پاڼه وګورئ.' },
    ],
  },
  emergency: { title: 'بیړنی حالت؟', body: 'ای طبیب د بیړنۍ مرستې بدیل نه دی. په بیړني حالت کې نږدې روغتون ته ورشئ. ځینې ستونزې حضوري معاینې ته اړتیا لري.' },
  last: { title: 'له یوه ساده پیغامه یې پیل کړئ', body: 'خپل نوم په واټس‌اپ کې ولیکئ؛ زموږ استازی به پاتې ګامونه درسره بشپړ کړي.' },
  footer: {
    tagline: 'د کوژک اسپیشلسټ کلینک، چمن یو خدمت',
    contactTitle: 'له ای طبیب سره اړیکه',
    address: 'کالج روډ، د ډګري کالج مخې ته، چمن',
    phoneLabel: 'په واټس‌اپ اړیکه',
    links: 'د پاڼې برخې',
    privacy: 'محرمیت',
    staff: 'د کارکوونکو ننوتل',
    copyright: '© ای طبیب · د کوژک اسپیشلسټ کلینک، چمن',
  },
  prepare: {
    eyebrow: 'تر پیغام مخکې',
    title: 'دا معلومات چمتو کړئ',
    intro: 'که دا معلومات له مخکې چمتو وي، مشوره ژر او ښه ترسره کېږي.',
    items: ['د ناروغ نوم، عمر او چېرته اوسېږي', 'اصلي ستونزه او له کله راهیسې ده', 'هغه درمل چې اوس یې خوري', 'پخواني راپورونه، ازموینې او نسخې (روښانه عکسونه)'],
  },
  profile: {
    navLabel: 'د ډاکټر پېژندنه',
    title: 'ډاکټر جلال الدین — د داخله طب ډاکټر، چمن',
    description: 'ډاکټر جلال الدین (ایم بي بي اېس، ایم ډي داخله طب) د کوژک اسپیشلسټ کلینک، چمن ډاکټر دی او د ای طبیب له لارې په پښتو، دري، اردو او انګلیسي انلاین طبي مشوره ورکوي.',
    lead: 'ډاکټر جلال الدین د کوژک اسپیشلسټ کلینک، چمن ډاکټر دی. د ای طبیب له لارې له هغو ناروغانو سره مرسته کوي چې کلینک ته راتګ ورته ستونزمن وي.',
    languagesTitle: 'ژبې',
    languages: 'پښتو، دري، اردو، انګلیسي',
    helpsTitle: 'په دې ستونزو کې مشوره',
    inPersonTitle: 'کله باید مستقیم روغتون ته ولاړ شئ',
    inPerson: ['د سینې سخت درد یا فشار', 'ناڅاپه د تنفس سخته ستونزه', 'بې هوښي، د بدن د یوې خوا کمزوري یا د خبرو ستونزه', 'ډېره وینه بهېدنه یا سخت ټپ', 'په کوچني ماشوم کې لوړه تبه او سستي'],
    clinicTitle: 'کلینک',
    cta: 'له ډاکټر سره مشوره پیل کړئ',
  },
  privacy: {
    title: 'د محرمیت خبرتیا',
    description: 'ای طبیب ستاسو کوم معلومات راټولوي، ولې یې راټولوي او څنګه یې ساتي.',
    updated: 'وروستی بدلون: ډسمبر ۲۰۲۶',
    back: 'سرپاڼې ته',
    sections: [
      { h: 'موږ کوم معلومات راټولوو', p: ['د ناروغ نوم او د واټس‌اپ شمېره.', 'هغه پیغامونه، عکسونه، راپورونه او غږیز پیغامونه چې تاسو یې په خپله خوښه رالېږئ.', 'د ډاکټر یادښتونه او هغه نسخه چې ډاکټر یې لیکي.'] },
      { h: 'ولې', p: ['یوازې د مشورې د تنظیم، ترسره کولو او تعقیب لپاره. ستاسو معلومات نه پلورل کېږي او د اعلانونو لپاره نه کارېږي.'] },
      { h: 'څوک یې لیدلی شي', p: ['یوازې د کوژک اسپیشلسټ کلینک اړوند کارکوونکي او ستاسو ډاکټر.', 'پیغامونه د واټس‌اپ (Meta) له لارې لېږدول کېږي او ویډیويي مشوره د یوه خوندي ویډیو خدمت له لارې کېږي.'] },
      { h: 'څنګه ساتل کېږي', p: ['معلومات د کلینک په خوندي سرور کې ساتل کېږي، یوازې د پټنوم لرونکو کارکوونکو لاسرسی ورته شته او هر لاسرسی ثبتېږي.', 'تر هغه وخته ساتل کېږي چې ستاسو د طبي ریکارډ او قانوني اړتیاوو لپاره اړین وي.'] },
      { h: 'ستاسو حقونه', p: ['تاسو کولی شئ په واټس‌اپ کې وغواړئ چې خپل معلومات وګورئ، سم یې کړئ یا یې د ړنګولو غوښتنه وکړئ، تر هغه حده چې قانون اجازه ورکوي.'] },
    ],
  },
}

const fa: SiteContent = {
  locale: 'fa',
  dir: 'rtl',
  ogLocale: 'fa_AF',
  languageName: 'دری',
  digits: FA_DIGITS,
  meta: {
    title: 'ای طبیب | مشورهٔ طبی آنلاین به زبان خودتان',
    description:
      'ای طبیب خدمتی از کلینیک تخصصی کوژک، چمن است. برای مشورهٔ طبی آنلاین با داکتر جلال‌الدین از طریق واتس‌اپ در تماس شوید. فیس ۲۰۰ افغانی.',
  },
  brand: { name: 'ای طبیب', tagline: 'خدمت کلینیک کوژک · چمن', logoAlt: 'لوگوی رسمی ای طبیب', homeLabel: 'ای طبیب، صفحهٔ اصلی' },
  nav: { how: 'چگونه کار می‌کند؟', doctor: 'داکتر شما', purpose: 'هدف ما', faq: 'سوالات متداول', main: 'بخش‌های اصلی', sections: 'بخش‌های صفحه', open: 'باز کردن مینو', close: 'بستن مینو', languages: 'زبان' },
  wa: {
    prefill: 'سلام، از طریق ای طبیب مشورهٔ طبی می‌خواهم.\nنام مریض: \nسن: \nمشکل اصلی: \nاز کجا: ',
    headerCta: 'تماس در واتس‌اپ',
    headerLabel: 'تماس از طریق واتس‌اپ',
    heroCta: 'مشوره را شروع کنید',
    doctorCta: 'دربارهٔ مشوره با داکتر سوال کنید',
    feeCta: 'دربارهٔ فیس سوال کنید',
    lastCta: 'مشوره را در واتس‌اپ شروع کنید',
    mobileCta: 'مشوره را در واتس‌اپ شروع کنید',
  },
  hero: {
    eyebrow: 'از چمن، برای مردم ما',
    title: 'داکتر شما، به زبان شما، از جای خودتان.',
    description: 'اگر آمدن به کلینیک برایتان دشوار است، ای طبیب از طریق واتس‌اپ شما را با داکتر جلال‌الدین برای مشورهٔ طبی وصل می‌کند.',
    secondary: 'روند کار را ببینید',
    hint: 'نام مریض را در واتس‌اپ بنویسید؛ نمایندهٔ ما مراحل بعدی را با شما تکمیل می‌کند.',
    location: 'کلینیک تخصصی کوژک، چمن',
    mockupTag: 'نمونهٔ تصویری',
    platform: 'صفحهٔ مشورهٔ eTabeeb',
    doctorName: 'داکتر جلال‌الدین',
    clinicShort: 'کلینیک تخصصی کوژک · چمن',
    patient: 'مریض نمونه',
    patientAria: 'تصویر نمونهٔ مریض',
    portraitAlt: 'داکتر جلال‌الدین با روپوش سفید طبی',
    caption: 'واتس‌اپ پیام و لینک مشوره را می‌رساند؛ تماس ویدیویی در صفحهٔ eTabeeb انجام می‌شود.',
  },
  trust: { label: 'معلومات کوتاه خدمت', items: ['یک شمارهٔ واتس‌اپ', 'به زبان خودتان', 'خدمت کلینیک از چمن'] },
  journey: {
    eyebrow: 'از اولین پیام تا نسخه',
    title: 'مشورهٔ شما چگونه انجام می‌شود؟',
    intro: 'هر مرحله روشن است؛ دربارهٔ وقت و پرداخت با نماینده صحبت کنید.',
    group: 'شش مرحلهٔ مشوره',
    step: 'مرحلهٔ {n}',
    stepOf: 'مرحلهٔ {n} از {t}',
    prev: 'مرحلهٔ قبلی',
    next: 'مرحلهٔ بعدی',
    previewLabel: 'نمونهٔ تصویری گفتگو در واتس‌اپ',
    previewNote: 'این تصاویر فقط برای توضیح روند کار است.',
    phoneAria: 'نمونهٔ تصویری {p}',
    phoneStatus: 'نمونهٔ تصویری',
    phoneDate: 'روند مشوره',
    steps: [
      { title: 'در واتس‌اپ پیام بفرستید', summary: 'نام مریض را بنویسید؛ شمارهٔ واتس‌اپ شما همراه پیام شناخته می‌شود.', preview: 'اولین پیام' },
      { title: 'نماینده معلومات را تکمیل می‌کند', summary: 'نماینده معلومات لازم را می‌گیرد و راپورها یا نسخه‌های قبلی را دریافت می‌کند.', preview: 'معلومات و فایل‌ها' },
      { title: 'روش پرداخت فیس را تایید کنید', summary: 'فیس و روش پرداخت را با نماینده تایید کنید؛ نماینده دریافت پول را نیز برایتان روشن می‌کند.', preview: 'تایید پرداخت' },
      { title: 'وقت مشوره تایید می‌شود', summary: 'داکتر وقت مشوره را تایید می‌کند و نماینده آن را در واتس‌اپ برایتان می‌فرستد.', preview: 'اطلاع وقت' },
      { title: 'در وقت تعیین‌شده مشوره کنید', summary: 'لینک مشورهٔ eTabeeb را باز کنید و با داکتر صحبت کنید. تماس در صفحهٔ eTabeeb انجام می‌شود.', preview: 'لینک مشوره' },
      { title: 'نسخه را در واتس‌اپ دریافت کنید', summary: 'داکتر مشوره را تکمیل می‌کند و نسخهٔ شما از طریق واتس‌اپ فرستاده می‌شود.', preview: 'اطلاع نسخه' },
    ],
    chat: {
      hello: 'سلام، برای مشوره تماس می‌گیرم.', askName: 'لطفاً نام مریض را بنویسید.', name: 'نام مریض',
      thanks: 'تشکر. نماینده معلومات دیگر را با شما تکمیل می‌کند.', report: 'راپور قبلی', reportSub: 'فایل فرستاده‌شده از طرف مریض', oldRx: 'نسخهٔ قبلی', oldRxSub: 'برای بازبینی',
      feeLabel: 'فیس مشوره', feeAmount: '۲۰۰ افغانی', feeAlt: 'یا ۷۰۰ کلدار پاکستانی', feeReply: 'روش پرداخت را با نماینده تایید کنید.', feeConfirmed: 'تایید از طرف نماینده',
      timeTitle: 'وقت مشوره تایید شد', timeText: 'وقت در واتس‌اپ برایتان فرستاده می‌شود.', timeReply: 'لطفاً در وقت تاییدشده حاضر باشید.',
      miniAlt: 'نمونهٔ تصویری داکتر', miniPlatform: 'صفحهٔ مشورهٔ eTabeeb', miniConfirm: 'مشوره در وقت تعیین‌شده',
      rxTitle: 'نسخهٔ مشوره', rxSub: 'از طرف داکتر تکمیل شد', rxReply: 'نسخهٔ شما اینجا فرستاده شد.', rxVia: 'از طریق واتس‌اپ',
    },
  },
  doctor: {
    eyebrow: 'داکتر شما',
    title: 'با داکتر جلال‌الدین صحبت کنید',
    alt: 'داکتر جلال‌الدین',
    clinic: 'کلینیک تخصصی کوژک، چمن',
    name: 'داکتر جلال‌الدین',
    credentials: ['ام بی بی اس', 'آر ام پی', 'ام دی، طب داخله', 'آموزش طب فامیلی در پوهنتون آغاخان'],
    bio: 'دربارهٔ صحت خود به زبان خودتان صحبت کنید؛ علایم، راپورها و نسخه‌های قبلی را می‌توانید با نماینده شریک کنید.',
    topicsTitle: 'موضوعات مشوره',
    topics: ['شکر و فشار بلند', 'پیگیری امراض مزمن', 'مشکلات معده و جگر', 'مشکلات تنفسی', 'اضطراب و افسردگی', 'نظر دوم طبی'],
  },
  mission: {
    eyebrow: 'هدف ما',
    title: 'راهی آسان برای رسیدن مردم ما به خدمات صحی',
    body: 'ای طبیب خدمتی از کلینیک تخصصی کوژک، چمن است. برای خانواده‌های افغانستان، باشندگان قریه‌های دوردست و کسانی که سفر و مصرف برایشان دشوار است، زمینهٔ مشورهٔ طبی را فراهم می‌کند. اگر آن طرف سرحد هستید و نمی‌توانید به چمن بیایید، از جای خودتان تماس بگیرید.',
    signature: 'کلینیک تخصصی کوژک · چمن',
  },
  fee: { eyebrow: 'فیس یک مشوره', amount: '۲۰۰ افغانی', alternate: 'یا ۷۰۰ کلدار پاکستانی', note: 'روش پرداخت و وقت مشوره را با نماینده تایید کنید. پیش از تایید پول نفرستید.' },
  faq: {
    eyebrow: 'رهنمایی',
    title: 'سوالات متداول',
    items: [
      { q: 'چگونه مشوره را شروع کنم؟', a: 'در واتس‌اپ پیام بفرستید و نام مریض را بنویسید. نمایندهٔ ما معلومات باقی را با شما تکمیل می‌کند.' },
      { q: 'آیا به اپلیکیشن جداگانه نیاز است؟', a: 'برای تماس و پیام‌ها از واتس‌اپ استفاده می‌شود. لینک مشورهٔ ویدیویی صفحهٔ مشورهٔ eTabeeb را در مرورگر موبایل باز می‌کند.' },
      { q: 'راپورها و نسخه‌های قبلی را چگونه شریک کنم؟', a: 'عکس‌ها یا فایل‌های واضح راپورها و نسخه‌های قبلی را در واتس‌اپ به نماینده بفرستید؛ او آن‌ها را به داکتر می‌رساند.' },
      { q: 'فیس و پرداخت چگونه تنظیم می‌شود؟', a: 'فیس ۲۰۰ افغانی یا ۷۰۰ کلدار پاکستانی است. روش پرداخت را با نماینده تایید کنید؛ پیش از تایید پول نفرستید.' },
      { q: 'وقت مشوره چه زمانی معلوم می‌شود؟', a: 'نماینده معلومات را تکمیل می‌کند، داکتر وقت را تایید می‌کند و سپس به شما اطلاع داده می‌شود.' },
      { q: 'اگر انترنت ضعیف باشد چه کنم؟', a: 'از قبل به نماینده بگویید تا نوع مناسب تماس را بررسی کند. کیفیت ویدیو یا صدا به وضعیت شبکه بستگی دارد؛ در شبکهٔ ضعیف مشورهٔ صوتی هم ممکن است.' },
      { q: 'معلومات من چگونه نگهداری می‌شود؟', a: 'معلومات شما فقط برای مشوره استفاده می‌شود و فقط کارمندان کلینیک و داکتر آن را می‌بینند. صفحهٔ حریم خصوصی را ببینید.' },
    ],
  },
  emergency: { title: 'حالت عاجل؟', body: 'ای طبیب جایگزین کمک عاجل نیست. در حالت عاجل به نزدیک‌ترین شفاخانه بروید. بعضی مشکلات به معاینهٔ حضوری نیاز دارند.' },
  last: { title: 'با یک پیام ساده شروع کنید', body: 'نام خود را در واتس‌اپ بنویسید؛ نمایندهٔ ما مراحل بعدی را با شما تکمیل می‌کند.' },
  footer: {
    tagline: 'خدمتی از کلینیک تخصصی کوژک، چمن',
    contactTitle: 'تماس با ای طبیب',
    address: 'سرک کالج، مقابل دگری کالج، چمن',
    phoneLabel: 'تماس در واتس‌اپ',
    links: 'بخش‌های صفحه',
    privacy: 'حریم خصوصی',
    staff: 'ورود کارمندان',
    copyright: '© ای طبیب · کلینیک تخصصی کوژک، چمن',
  },
  prepare: {
    eyebrow: 'پیش از پیام',
    title: 'این معلومات را آماده کنید',
    intro: 'اگر این معلومات از قبل آماده باشد، مشوره سریع‌تر و بهتر انجام می‌شود.',
    items: ['نام، سن و محل زندگی مریض', 'مشکل اصلی و از چه زمانی شروع شده', 'دواهایی که فعلاً استفاده می‌کند', 'راپورها، معاینات و نسخه‌های قبلی (عکس‌های واضح)'],
  },
  profile: {
    navLabel: 'معرفی داکتر',
    title: 'داکتر جلال‌الدین — داکتر طب داخله، چمن',
    description: 'داکتر جلال‌الدین (ام بی بی اس، ام دی طب داخله) داکتر کلینیک تخصصی کوژک، چمن است و از طریق ای طبیب به زبان‌های پشتو، دری، اردو و انگلیسی مشورهٔ طبی آنلاین می‌دهد.',
    lead: 'داکتر جلال‌الدین داکتر کلینیک تخصصی کوژک، چمن است. او از طریق ای طبیب به مریضانی کمک می‌کند که آمدن به کلینیک برایشان دشوار است.',
    languagesTitle: 'زبان‌ها',
    languages: 'پشتو، دری، اردو، انگلیسی',
    helpsTitle: 'مشوره در این مشکلات',
    inPersonTitle: 'چه وقت باید مستقیم به شفاخانه بروید',
    inPerson: ['درد یا فشار شدید قفسهٔ سینه', 'مشکل شدید و ناگهانی تنفس', 'بی‌هوشی، ضعف یک طرف بدن یا مشکل در گفتار', 'خونریزی زیاد یا زخم شدید', 'تب بلند همراه با سستی در طفل خردسال'],
    clinicTitle: 'کلینیک',
    cta: 'مشوره با داکتر را شروع کنید',
  },
  privacy: {
    title: 'اطلاعیهٔ حریم خصوصی',
    description: 'ای طبیب چه معلوماتی از شما جمع می‌کند، چرا، و چگونه آن را نگه می‌دارد.',
    updated: 'آخرین تغییر: دسمبر ۲۰۲۶',
    back: 'صفحهٔ اصلی',
    sections: [
      { h: 'چه معلوماتی جمع می‌کنیم', p: ['نام مریض و شمارهٔ واتس‌اپ.', 'پیام‌ها، عکس‌ها، راپورها و پیام‌های صوتی که خودتان می‌فرستید.', 'یادداشت‌های داکتر و نسخه‌ای که داکتر می‌نویسد.'] },
      { h: 'چرا', p: ['فقط برای تنظیم، انجام و پیگیری مشوره. معلومات شما فروخته نمی‌شود و برای اعلانات استفاده نمی‌شود.'] },
      { h: 'چه کسی آن را می‌بیند', p: ['فقط کارمندان مربوط کلینیک تخصصی کوژک و داکتر شما.', 'پیام‌ها از طریق واتس‌اپ (Meta) منتقل می‌شوند و مشورهٔ ویدیویی از طریق یک خدمت ویدیویی امن انجام می‌شود.'] },
      { h: 'چگونه نگهداری می‌شود', p: ['معلومات در سرور امن کلینیک نگهداری می‌شود، فقط کارمندان دارای رمز به آن دسترسی دارند و هر دسترسی ثبت می‌شود.', 'تا زمانی نگهداری می‌شود که برای ریکارد طبی شما و الزامات قانونی لازم باشد.'] },
      { h: 'حقوق شما', p: ['می‌توانید در واتس‌اپ درخواست کنید معلومات خود را ببینید، اصلاح کنید یا حذف آن را بخواهید، تا حدی که قانون اجازه می‌دهد.'] },
    ],
  },
}

const ur: SiteContent = {
  locale: 'ur',
  dir: 'rtl',
  ogLocale: 'ur_PK',
  languageName: 'اردو',
  digits: FA_DIGITS,
  meta: {
    title: 'ای طبیب | گھر بیٹھے آن لائن طبی مشورہ',
    description:
      'ای طبیب کوژک اسپیشلسٹ کلینک، چمن کی ایک سروس ہے۔ ڈاکٹر جلال الدین سے آن لائن طبی مشورے کے لیے واٹس ایپ پر رابطہ کریں۔ فیس ۷۰۰ روپے۔',
  },
  brand: { name: 'ای طبیب', tagline: 'کوژک کلینک کی سروس · چمن', logoAlt: 'ای طبیب کا سرکاری لوگو', homeLabel: 'ای طبیب، مرکزی صفحہ' },
  nav: { how: 'یہ کیسے کام کرتا ہے؟', doctor: 'آپ کے ڈاکٹر', purpose: 'ہمارا مقصد', faq: 'عام سوالات', main: 'مرکزی حصے', sections: 'صفحے کے حصے', open: 'مینو کھولیں', close: 'مینو بند کریں', languages: 'زبان' },
  wa: {
    prefill: 'السلام علیکم، میں ای طبیب کے ذریعے طبی مشورہ چاہتا/چاہتی ہوں۔\nمریض کا نام: \nعمر: \nاصل مسئلہ: \nکہاں سے: ',
    headerCta: 'واٹس ایپ پر رابطہ',
    headerLabel: 'واٹس ایپ کے ذریعے رابطہ',
    heroCta: 'مشورہ شروع کریں',
    doctorCta: 'ڈاکٹر سے مشورے کے بارے میں پوچھیں',
    feeCta: 'فیس کے بارے میں پوچھیں',
    lastCta: 'واٹس ایپ پر مشورہ شروع کریں',
    mobileCta: 'واٹس ایپ پر مشورہ شروع کریں',
  },
  hero: {
    eyebrow: 'چمن سے، اپنے لوگوں کے لیے',
    title: 'آپ کا ڈاکٹر، آپ کی زبان میں، آپ کے اپنے گھر سے۔',
    description: 'اگر کلینک آنا مشکل ہو تو ای طبیب واٹس ایپ کے ذریعے آپ کو ڈاکٹر جلال الدین سے طبی مشورے کے لیے جوڑتا ہے۔',
    secondary: 'طریقہ کار دیکھیں',
    hint: 'واٹس ایپ پر مریض کا نام لکھیں؛ ہمارا نمائندہ باقی مراحل آپ کے ساتھ مکمل کرے گا۔',
    location: 'کوژک اسپیشلسٹ کلینک، چمن',
    mockupTag: 'تصویری مثال',
    platform: 'eTabeeb مشاورتی صفحہ',
    doctorName: 'ڈاکٹر جلال الدین',
    clinicShort: 'کوژک اسپیشلسٹ کلینک · چمن',
    patient: 'فرضی مریض',
    patientAria: 'مریض کی فرضی تصویر',
    portraitAlt: 'ڈاکٹر جلال الدین سفید کلینیکل کوٹ میں',
    caption: 'واٹس ایپ پیغام اور مشورے کا لنک پہنچاتا ہے؛ ویڈیو کال eTabeeb کے صفحے پر ہوتی ہے۔',
  },
  trust: { label: 'سروس کی مختصر معلومات', items: ['ایک واٹس ایپ نمبر', 'آپ کی اپنی زبان میں', 'چمن سے کلینک کی سروس'] },
  journey: {
    eyebrow: 'پہلے پیغام سے نسخے تک',
    title: 'آپ کا مشورہ کیسے ہوتا ہے؟',
    intro: 'ہر مرحلہ واضح ہے؛ وقت اور ادائیگی کے بارے میں نمائندے سے بات کریں۔',
    group: 'مشورے کے چھ مراحل',
    step: 'مرحلہ {n}',
    stepOf: 'مرحلہ {n} از {t}',
    prev: 'پچھلا مرحلہ',
    next: 'اگلا مرحلہ',
    previewLabel: 'واٹس ایپ گفتگو کی تصویری مثال',
    previewNote: 'یہ تصاویر صرف طریقہ کار سمجھانے کے لیے ہیں۔',
    phoneAria: '{p} کی تصویری مثال',
    phoneStatus: 'تصویری مثال',
    phoneDate: 'مشورے کا عمل',
    steps: [
      { title: 'واٹس ایپ پر پیغام بھیجیں', summary: 'مریض کا نام لکھیں؛ آپ کا واٹس ایپ نمبر پیغام کے ساتھ پہچانا جاتا ہے۔', preview: 'پہلا پیغام' },
      { title: 'نمائندہ معلومات مکمل کرتا ہے', summary: 'نمائندہ ضروری معلومات لیتا ہے اور پرانی رپورٹیں یا نسخے وصول کرتا ہے۔', preview: 'معلومات اور فائلیں' },
      { title: 'فیس کی ادائیگی کا طریقہ طے کریں', summary: 'فیس اور ادائیگی کا طریقہ نمائندے سے طے کریں؛ نمائندہ رقم کی وصولی کی تصدیق بھی کرے گا۔', preview: 'ادائیگی کی تصدیق' },
      { title: 'مشورے کا وقت طے ہوتا ہے', summary: 'ڈاکٹر وقت کی تصدیق کرتے ہیں اور نمائندہ آپ کو واٹس ایپ پر بھیج دیتا ہے۔', preview: 'وقت کی اطلاع' },
      { title: 'مقررہ وقت پر مشورہ کریں', summary: 'eTabeeb کا مشاورتی لنک کھولیں اور ڈاکٹر سے بات کریں۔ کال eTabeeb کے صفحے پر ہوتی ہے۔', preview: 'مشورے کا لنک' },
      { title: 'نسخہ واٹس ایپ پر وصول کریں', summary: 'ڈاکٹر مشورہ مکمل کرتے ہیں اور آپ کا نسخہ واٹس ایپ کے ذریعے بھیجا جاتا ہے۔', preview: 'نسخے کی اطلاع' },
    ],
    chat: {
      hello: 'السلام علیکم، مشورے کے لیے رابطہ کر رہا ہوں۔', askName: 'براہ کرم مریض کا نام لکھیں۔', name: 'مریض کا نام',
      thanks: 'شکریہ۔ نمائندہ باقی معلومات آپ کے ساتھ مکمل کرے گا۔', report: 'پرانی رپورٹ', reportSub: 'مریض کی بھیجی ہوئی فائل', oldRx: 'پرانا نسخہ', oldRxSub: 'جائزے کے لیے',
      feeLabel: 'مشورے کی فیس', feeAmount: '۷۰۰ روپے', feeAlt: 'یا ۲۰۰ افغانی', feeReply: 'ادائیگی کا طریقہ نمائندے سے طے کریں۔', feeConfirmed: 'نمائندے کی طرف سے تصدیق',
      timeTitle: 'مشورے کا وقت طے ہو گیا', timeText: 'وقت آپ کو واٹس ایپ پر بھیجا جائے گا۔', timeReply: 'براہ کرم طے شدہ وقت پر موجود رہیں۔',
      miniAlt: 'ڈاکٹر کی تصویری مثال', miniPlatform: 'eTabeeb مشاورتی صفحہ', miniConfirm: 'مقررہ وقت پر مشورہ',
      rxTitle: 'مشورے کا نسخہ', rxSub: 'ڈاکٹر نے مکمل کر دیا', rxReply: 'آپ کا نسخہ یہاں بھیج دیا گیا ہے۔', rxVia: 'واٹس ایپ کے ذریعے',
    },
  },
  doctor: {
    eyebrow: 'آپ کے ڈاکٹر',
    title: 'ڈاکٹر جلال الدین سے بات کریں',
    alt: 'ڈاکٹر جلال الدین',
    clinic: 'کوژک اسپیشلسٹ کلینک، چمن',
    name: 'ڈاکٹر جلال الدین',
    credentials: ['ایم بی بی ایس', 'آر ایم پی', 'ایم ڈی، انٹرنل میڈیسن', 'آغا خان یونیورسٹی سے فیملی میڈیسن کی تربیت'],
    bio: 'اپنی صحت کے بارے میں اپنی زبان میں بات کریں؛ اپنی علامات، پرانی رپورٹیں اور نسخے نمائندے کے ساتھ شیئر کر سکتے ہیں۔',
    topicsTitle: 'مشورے کے موضوعات',
    topics: ['شوگر اور بلڈ پریشر', 'دائمی امراض کی نگرانی', 'معدے اور جگر کے مسائل', 'سانس کے مسائل', 'پریشانی اور ڈپریشن', 'دوسری طبی رائے'],
  },
  mission: {
    eyebrow: 'ہمارا مقصد',
    title: 'اپنے لوگوں کے لیے علاج تک آسان رسائی',
    body: 'ای طبیب کوژک اسپیشلسٹ کلینک، چمن کی ایک سروس ہے۔ یہ افغانستان کے خاندانوں، دور دراز دیہات کے رہائشیوں اور ان لوگوں کو طبی مشورہ فراہم کرتی ہے جن کے لیے سفر اور اخراجات مشکل ہیں۔ اگر آپ سرحد کے اُس پار ہیں اور چمن نہیں آ سکتے تو اپنی جگہ سے رابطہ کریں۔',
    signature: 'کوژک اسپیشلسٹ کلینک · چمن',
  },
  fee: { eyebrow: 'ایک مشورے کی فیس', amount: '۷۰۰ روپے', alternate: 'یا ۲۰۰ افغانی', note: 'ادائیگی کا طریقہ اور مشورے کا وقت نمائندے سے طے کریں۔ تصدیق سے پہلے رقم نہ بھیجیں۔' },
  faq: {
    eyebrow: 'رہنمائی',
    title: 'عام سوالات',
    items: [
      { q: 'مشورہ کیسے شروع کروں؟', a: 'واٹس ایپ پر پیغام بھیجیں اور مریض کا نام لکھیں۔ ہمارا نمائندہ باقی معلومات آپ کے ساتھ مکمل کرے گا۔' },
      { q: 'کیا الگ ایپ کی ضرورت ہے؟', a: 'رابطے اور پیغامات کے لیے واٹس ایپ استعمال ہوتا ہے۔ ویڈیو مشورے کا لنک موبائل براؤزر میں eTabeeb کا مشاورتی صفحہ کھولتا ہے۔' },
      { q: 'پرانی رپورٹیں اور نسخے کیسے بھیجوں؟', a: 'رپورٹوں اور پرانے نسخوں کی واضح تصاویر یا فائلیں واٹس ایپ پر نمائندے کو بھیجیں؛ وہ انہیں ڈاکٹر تک پہنچائے گا۔' },
      { q: 'فیس اور ادائیگی کیسے ہوتی ہے؟', a: 'فیس ۷۰۰ پاکستانی روپے یا ۲۰۰ افغانی ہے۔ ادائیگی کا طریقہ نمائندے سے طے کریں؛ تصدیق سے پہلے رقم نہ بھیجیں۔' },
      { q: 'مشورے کا وقت کب معلوم ہوگا؟', a: 'نمائندہ معلومات مکمل کرتا ہے، ڈاکٹر وقت کی تصدیق کرتے ہیں اور پھر آپ کو اطلاع دی جاتی ہے۔' },
      { q: 'اگر انٹرنیٹ کمزور ہو تو کیا کروں؟', a: 'نمائندے کو پہلے بتا دیں تاکہ وہ رابطے کا مناسب طریقہ دیکھ سکے۔ ویڈیو یا آواز کا معیار نیٹ ورک پر منحصر ہے؛ کمزور نیٹ ورک پر صرف آڈیو مشورہ بھی ممکن ہے۔' },
      { q: 'میری معلومات کیسے محفوظ رکھی جاتی ہیں؟', a: 'آپ کی معلومات صرف مشورے کے لیے استعمال ہوتی ہیں اور صرف کلینک کا عملہ اور ڈاکٹر انہیں دیکھ سکتے ہیں۔ رازداری کا صفحہ دیکھیں۔' },
    ],
  },
  emergency: { title: 'ہنگامی صورتحال؟', body: 'ای طبیب ہنگامی طبی امداد کا متبادل نہیں ہے۔ ہنگامی صورت میں قریبی ہسپتال جائیں۔ کچھ مسائل کے لیے براہ راست معائنہ ضروری ہوتا ہے۔' },
  last: { title: 'ایک سادہ پیغام سے شروع کریں', body: 'واٹس ایپ پر اپنا نام لکھیں؛ ہمارا نمائندہ باقی مراحل آپ کے ساتھ مکمل کرے گا۔' },
  footer: {
    tagline: 'کوژک اسپیشلسٹ کلینک، چمن کی ایک سروس',
    contactTitle: 'ای طبیب سے رابطہ',
    address: 'کالج روڈ، ڈگری کالج کے سامنے، چمن',
    phoneLabel: 'واٹس ایپ پر رابطہ',
    links: 'صفحے کے حصے',
    privacy: 'رازداری',
    staff: 'عملے کا لاگ اِن',
    copyright: '© ای طبیب · کوژک اسپیشلسٹ کلینک، چمن',
  },
  prepare: {
    eyebrow: 'پیغام سے پہلے',
    title: 'یہ معلومات تیار رکھیں',
    intro: 'اگر یہ معلومات پہلے سے تیار ہوں تو مشورہ جلد اور بہتر ہوتا ہے۔',
    items: ['مریض کا نام، عمر اور رہائش کی جگہ', 'اصل مسئلہ اور کب سے ہے', 'وہ دوائیں جو آج کل استعمال ہو رہی ہیں', 'پرانی رپورٹیں، ٹیسٹ اور نسخے (واضح تصاویر)'],
  },
  profile: {
    navLabel: 'ڈاکٹر کا تعارف',
    title: 'ڈاکٹر جلال الدین — انٹرنل میڈیسن، چمن',
    description: 'ڈاکٹر جلال الدین (ایم بی بی ایس، ایم ڈی انٹرنل میڈیسن) کوژک اسپیشلسٹ کلینک، چمن کے ڈاکٹر ہیں اور ای طبیب کے ذریعے پشتو، دری، اردو اور انگریزی میں آن لائن طبی مشورہ دیتے ہیں۔',
    lead: 'ڈاکٹر جلال الدین کوژک اسپیشلسٹ کلینک، چمن کے ڈاکٹر ہیں۔ ای طبیب کے ذریعے وہ ان مریضوں کی مدد کرتے ہیں جن کے لیے کلینک آنا مشکل ہو۔',
    languagesTitle: 'زبانیں',
    languages: 'پشتو، دری، اردو، انگریزی',
    helpsTitle: 'ان مسائل میں مشورہ',
    inPersonTitle: 'کب فوراً ہسپتال جانا چاہیے',
    inPerson: ['سینے میں شدید درد یا دباؤ', 'اچانک سانس لینے میں شدید دشواری', 'بے ہوشی، جسم کے ایک طرف کمزوری یا بولنے میں مشکل', 'زیادہ خون بہنا یا شدید چوٹ', 'چھوٹے بچے میں تیز بخار کے ساتھ سستی'],
    clinicTitle: 'کلینک',
    cta: 'ڈاکٹر سے مشورہ شروع کریں',
  },
  privacy: {
    title: 'رازداری کا نوٹس',
    description: 'ای طبیب آپ کی کون سی معلومات جمع کرتا ہے، کیوں، اور انہیں کیسے محفوظ رکھتا ہے۔',
    updated: 'آخری ترمیم: دسمبر ۲۰۲۶',
    back: 'مرکزی صفحہ',
    sections: [
      { h: 'ہم کون سی معلومات جمع کرتے ہیں', p: ['مریض کا نام اور واٹس ایپ نمبر۔', 'وہ پیغامات، تصاویر، رپورٹیں اور صوتی پیغامات جو آپ خود بھیجتے ہیں۔', 'ڈاکٹر کے نوٹس اور ڈاکٹر کا لکھا ہوا نسخہ۔'] },
      { h: 'کیوں', p: ['صرف مشورے کے انتظام، انجام دہی اور فالو اپ کے لیے۔ آپ کی معلومات فروخت نہیں کی جاتیں اور اشتہارات کے لیے استعمال نہیں ہوتیں۔'] },
      { h: 'کون دیکھ سکتا ہے', p: ['صرف کوژک اسپیشلسٹ کلینک کا متعلقہ عملہ اور آپ کے ڈاکٹر۔', 'پیغامات واٹس ایپ (Meta) کے ذریعے منتقل ہوتے ہیں اور ویڈیو مشورہ ایک محفوظ ویڈیو سروس کے ذریعے ہوتا ہے۔'] },
      { h: 'معلومات کیسے محفوظ رکھی جاتی ہیں', p: ['معلومات کلینک کے محفوظ سرور پر رکھی جاتی ہیں، صرف پاس ورڈ رکھنے والا عملہ رسائی رکھتا ہے اور ہر رسائی ریکارڈ ہوتی ہے۔', 'یہ اس وقت تک رکھی جاتی ہیں جب تک آپ کے طبی ریکارڈ اور قانونی تقاضوں کے لیے ضروری ہو۔'] },
      { h: 'آپ کے حقوق', p: ['آپ واٹس ایپ پر درخواست کر سکتے ہیں کہ اپنی معلومات دیکھیں، درست کریں یا حذف کرنے کی درخواست کریں، جہاں تک قانون اجازت دیتا ہے۔'] },
    ],
  },
}

const en: SiteContent = {
  locale: 'en',
  dir: 'ltr',
  ogLocale: 'en_US',
  languageName: 'English',
  digits: EN_DIGITS,
  meta: {
    title: 'eTabeeb | Online medical consultation from home',
    description:
      'eTabeeb is a service of Kozhak Specialist Clinic, Chaman. Contact us on WhatsApp for an online consultation with Dr. Jalaluddin in Pashto, Dari, Urdu or English. Fee: 200 AFN / 700 PKR.',
  },
  brand: { name: 'eTabeeb', tagline: 'A Kozhak Clinic service · Chaman', logoAlt: 'eTabeeb official logo', homeLabel: 'eTabeeb, home' },
  nav: { how: 'How it works', doctor: 'Your doctor', purpose: 'Our purpose', faq: 'FAQ', main: 'Main sections', sections: 'Page sections', open: 'Open menu', close: 'Close menu', languages: 'Language' },
  wa: {
    prefill: "Hello, I'd like a medical consultation through eTabeeb.\nPatient name: \nAge: \nMain problem: \nCity / village: ",
    headerCta: 'WhatsApp us',
    headerLabel: 'Contact us on WhatsApp',
    heroCta: 'Start a consultation',
    doctorCta: 'Ask about a consultation with the doctor',
    feeCta: 'Ask about the fee',
    lastCta: 'Start on WhatsApp',
    mobileCta: 'Start a consultation on WhatsApp',
  },
  hero: {
    eyebrow: 'From Chaman, for our people',
    title: 'Your doctor, in your language, from where you are.',
    description: 'If travelling to the clinic is hard, eTabeeb connects you with Dr. Jalaluddin for a medical consultation through WhatsApp.',
    secondary: 'See how it works',
    hint: 'Send the patient’s name on WhatsApp; our coordinator completes the rest with you.',
    location: 'Kozhak Specialist Clinic, Chaman',
    mockupTag: 'Illustration',
    platform: 'eTabeeb consultation page',
    doctorName: 'Dr. Jalaluddin',
    clinicShort: 'Kozhak Specialist Clinic · Chaman',
    patient: 'Example patient',
    patientAria: 'Illustrative patient',
    portraitAlt: 'Dr. Jalaluddin in a white clinical coat',
    caption: 'WhatsApp carries the messages and the consultation link; the video call happens on the eTabeeb page.',
  },
  trust: { label: 'Service at a glance', items: ['One WhatsApp number', 'In your own language', 'A clinic service from Chaman'] },
  journey: {
    eyebrow: 'From first message to prescription',
    title: 'How your consultation works',
    intro: 'Every step is clear; talk to the coordinator about timing and payment.',
    group: 'Six consultation steps',
    step: 'Step {n}',
    stepOf: 'Step {n} of {t}',
    prev: 'Previous step',
    next: 'Next step',
    previewLabel: 'Illustration of the WhatsApp conversation',
    previewNote: 'These images only illustrate the process.',
    phoneAria: 'Illustration: {p}',
    phoneStatus: 'Illustration',
    phoneDate: 'Consultation',
    steps: [
      { title: 'Send a WhatsApp message', summary: 'Write the patient’s name; your WhatsApp number identifies you.', preview: 'First message' },
      { title: 'The coordinator completes your details', summary: 'The coordinator collects what is needed and receives old reports or prescriptions.', preview: 'Details and files' },
      { title: 'Confirm how to pay the fee', summary: 'Agree the fee and payment method with the coordinator, who also confirms when payment is received.', preview: 'Payment confirmation' },
      { title: 'Your appointment time is confirmed', summary: 'The doctor confirms the time and the coordinator sends it to you on WhatsApp.', preview: 'Time notice' },
      { title: 'Consult at the agreed time', summary: 'Open the eTabeeb consultation link and talk to the doctor. The call happens on the eTabeeb page.', preview: 'Consultation link' },
      { title: 'Receive your prescription on WhatsApp', summary: 'The doctor completes the consultation and your prescription is sent on WhatsApp.', preview: 'Prescription notice' },
    ],
    chat: {
      hello: 'Hello, I’d like a consultation.', askName: 'Please write the patient’s name.', name: 'Patient name',
      thanks: 'Thank you. The coordinator will complete the rest with you.', report: 'Previous report', reportSub: 'File sent by the patient', oldRx: 'Previous prescription', oldRxSub: 'For review',
      feeLabel: 'Consultation fee', feeAmount: '200 AFN', feeAlt: 'or 700 PKR', feeReply: 'Please confirm the payment method with the coordinator.', feeConfirmed: 'Confirmed by the coordinator',
      timeTitle: 'Consultation time confirmed', timeText: 'The time will be sent to you on WhatsApp.', timeReply: 'Please be available at the confirmed time.',
      miniAlt: 'Illustration of the doctor', miniPlatform: 'eTabeeb consultation page', miniConfirm: 'Scheduled consultation',
      rxTitle: 'Consultation prescription', rxSub: 'Completed by the doctor', rxReply: 'Your prescription has been sent here.', rxVia: 'Via WhatsApp',
    },
  },
  doctor: {
    eyebrow: 'Your doctor',
    title: 'Talk to Dr. Jalaluddin',
    alt: 'Dr. Jalaluddin',
    clinic: 'Kozhak Specialist Clinic, Chaman',
    name: 'Dr. Jalaluddin',
    credentials: ['MBBS', 'RMP', 'MD, Internal Medicine', 'Family Medicine training, Aga Khan University'],
    bio: 'Talk about your health in your own language; you can share your symptoms, old reports and prescriptions with the coordinator.',
    topicsTitle: 'Consultation topics',
    topics: ['Diabetes and high blood pressure', 'Chronic disease follow-up', 'Stomach and liver problems', 'Breathing problems', 'Anxiety and depression', 'Second medical opinion'],
  },
  mission: {
    eyebrow: 'Our purpose',
    title: 'An easier way for our people to reach care',
    body: 'eTabeeb is a service of Kozhak Specialist Clinic, Chaman. It brings medical consultations to families in Afghanistan, people in remote villages and anyone for whom travel and cost are a barrier. If you are across the border and cannot come to Chaman, you can consult from where you are.',
    signature: 'Kozhak Specialist Clinic · Chaman',
  },
  fee: { eyebrow: 'Fee for one consultation', amount: '200 AFN', alternate: 'or 700 PKR', note: 'Confirm the payment method and consultation time with the coordinator. Do not send money before confirmation.' },
  faq: {
    eyebrow: 'Guidance',
    title: 'Frequently asked questions',
    items: [
      { q: 'How do I start a consultation?', a: 'Send a WhatsApp message with the patient’s name. Our coordinator completes the remaining details with you.' },
      { q: 'Do I need a separate app?', a: 'WhatsApp is used for contact and messages. The video consultation link opens the eTabeeb consultation page in your phone’s browser.' },
      { q: 'How do I share old reports and prescriptions?', a: 'Send clear photos or files of reports and old prescriptions to the coordinator on WhatsApp; they pass them to the doctor.' },
      { q: 'How do the fee and payment work?', a: 'The fee is 200 AFN or 700 PKR. Confirm the payment method with the coordinator; do not send money before confirmation.' },
      { q: 'When will I know my consultation time?', a: 'The coordinator completes your details, the doctor confirms a time and you are informed.' },
      { q: 'What if my internet is weak?', a: 'Tell the coordinator in advance so they can arrange the best way to connect. Video and audio quality depend on the network; an audio-only consultation is possible on weak connections.' },
      { q: 'How is my information kept?', a: 'Your information is used only for your consultation and is seen only by clinic staff and the doctor. See the privacy page.' },
    ],
  },
  emergency: { title: 'Emergency?', body: 'eTabeeb is not a substitute for emergency care. In an emergency go to the nearest hospital. Some problems need an in-person examination.' },
  last: { title: 'Start with one simple message', body: 'Write your name on WhatsApp; our coordinator completes the next steps with you.' },
  footer: {
    tagline: 'A service of Kozhak Specialist Clinic, Chaman',
    contactTitle: 'Contact eTabeeb',
    address: 'College Road, opposite Degree College, Chaman',
    phoneLabel: 'WhatsApp',
    links: 'Page sections',
    privacy: 'Privacy',
    staff: 'Staff sign-in',
    copyright: '© eTabeeb · Kozhak Specialist Clinic, Chaman',
  },
  prepare: {
    eyebrow: 'Before you message',
    title: 'Have this information ready',
    intro: 'With these details ready, your consultation is quicker and better.',
    items: ['Patient’s name, age and where they live', 'The main problem and since when', 'Medicines currently being taken', 'Old reports, test results and prescriptions (clear photos)'],
  },
  profile: {
    navLabel: 'About the doctor',
    title: 'Dr. Jalaluddin — Internal Medicine, Chaman',
    description: 'Dr. Jalaluddin (MBBS, MD Internal Medicine) is the physician at Kozhak Specialist Clinic, Chaman, offering online consultations through eTabeeb in Pashto, Dari, Urdu and English.',
    lead: 'Dr. Jalaluddin is the physician at Kozhak Specialist Clinic, Chaman. Through eTabeeb he helps patients for whom travelling to the clinic is difficult.',
    languagesTitle: 'Languages',
    languages: 'Pashto, Dari, Urdu, English',
    helpsTitle: 'Consultations for',
    inPersonTitle: 'When to go to a hospital directly',
    inPerson: ['Severe chest pain or pressure', 'Sudden, severe difficulty breathing', 'Fainting, weakness of one side of the body, or trouble speaking', 'Heavy bleeding or a serious injury', 'High fever with drowsiness in a young child'],
    clinicTitle: 'Clinic',
    cta: 'Start a consultation with the doctor',
  },
  privacy: {
    title: 'Privacy notice',
    description: 'What information eTabeeb collects, why, and how it is kept.',
    updated: 'Last updated: December 2026',
    back: 'Home',
    sections: [
      { h: 'What we collect', p: ['The patient’s name and WhatsApp number.', 'Messages, photos, reports and voice notes that you choose to send.', 'The doctor’s notes and the prescription the doctor writes.'] },
      { h: 'Why', p: ['Only to arrange, provide and follow up your consultation. Your information is never sold or used for advertising.'] },
      { h: 'Who can see it', p: ['Only the relevant staff of Kozhak Specialist Clinic and your doctor.', 'Messages travel through WhatsApp (Meta), and video consultations use a secure video service.'] },
      { h: 'How it is kept', p: ['Information is stored on the clinic’s secured server; only staff with passwords can access it and every access is logged.', 'It is kept for as long as needed for your medical record and legal requirements.'] },
      { h: 'Your rights', p: ['You can ask on WhatsApp to see or correct your information, or ask for it to be deleted, as far as the law allows.'] },
    ],
  },
}

export const content: Record<Locale, SiteContent> = { ps, fa, ur, en }

export function getContent(locale: string): SiteContent {
  return content[(locales as readonly string[]).includes(locale) ? (locale as Locale) : defaultLocale]
}

export function toLocaleDigits(c: SiteContent, n: number): string {
  return String(n).split('').map((d) => c.digits[Number(d)] ?? d).join('')
}

export function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => values[k] ?? '')
}
