/**
 * 「第8回 春の花まつり 日台交流フェスタ」出店者・出演者募集LP 定数データ
 * 画面に表示する文言・数値はすべてこのファイルで一元管理します。
 * 未確定の項目は TODO: を残し、表示値は「詳細は決まり次第お知らせします」とします。
 */

export const PENDING_TEXT = '詳細は決まり次第お知らせします';

export type BenefitIconKey = 'tour' | 'relax' | 'taiwan' | 'tea';

export interface RecruitmentSlot {
  id: 'booth' | 'stage';
  ribbonLabel: string;
  count: number;
  unit: string;
  title: string;
  deadlineNote: string;
  tone: 'red' | 'blue';
}

export interface BenefitItem {
  id: BenefitIconKey;
  title: string;
  description: string;
  color: 'red' | 'gold' | 'blue' | 'crimson';
}

export interface OverviewRow {
  id: string;
  label: string;
  value: string;
  note?: string;
  phone?: {
    display: string;
    href: string;
    hours?: string;
  };
  email?: {
    display: string;
    href: string;
  };
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/** 未確定項目を安全な表示文字列へ変換（TODOマーカー付き未確定値はPENDING_TEXTを返す） */
export function resolveField(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('TODO:')) {
    return PENDING_TEXT;
  }
  return trimmed;
}

/** TODOマーカー付き未確定項目や空値かどうか */
export function hasContent(raw: string | null | undefined): boolean {
  return Boolean(raw && raw.trim().length > 0);
}

export const EVENT_META = {
  edition: '第8回',
  titleMain: '春の花まつり',
  titleSub: '日台交流フェスタ',
  fullTitle: '第8回 春の花まつり 日台交流フェスタ',
  dateDisplayHero: '2027.5.23',
  weekdayHero: 'SUN',
  dateFull: '2027年5月23日（日）',
  venue: '鶴見公会堂',
  venueFull: '横浜市鶴見公会堂 6階・7階',
  heroLead: '出店・出演者、大募集！',
  heroCta: '応募する（1〜2分）',
  stickyCta: '応募する（1〜2分）',
  formUrl: 'https://ws.formzu.net/dist/S274270592',
} as const;

/** 開催概要の確定済み・未確定情報（未確定は TODO: を残し、表示値は PENDING_TEXT） */
export const EVENT_DETAILS = {
  openTime: '10時〜17時30分',
  venueAddress: '横浜市鶴見区豊岡町2-1 フーガ1 6階・7階',
  access: 'JR京浜東北線「鶴見駅」西口徒歩1分／京浜急行線「京急鶴見駅」徒歩5分',
  participationFee: '3,000円',
  applicationDeadline: '2027年2月10日（水）',
  contactOrganization: '社団法人櫻花日台文化交流会',
  contactPhoneDisplay: '050-5236-1704',
  contactPhoneHref: 'tel:05052361704',
  contactPhoneHours: '10時〜20時',
  contactEmailDisplay: 'tenka21@gmail.com',
  contactEmailHref: 'mailto:tenka21@gmail.com',
  // TODO: 入場料を確定させる
  admissionFee: 'TODO: 入場料未定',
  // TODO: 主催・共催・後援の正式名称を確定させる
  organizers: 'TODO: 主催・後援未定',
  // TODO: 当日の搬入時間を確定させる
  loadInTime: 'TODO: 搬入時間未定',
  // TODO: 舞台出演の持ち時間を確定させる
  stageDuration: 'TODO: 舞台の持ち時間未定',
  // TODO: 子ども連れ来場の案内文を確定させる
  childrenNotice: 'TODO: 子ども連れ来場の案内未定',
} as const;

export const GREETING_SECTION = {
  ariaLabel: 'ごあいさつ',
  catchLine1: '花と笑顔が咲く日。',
  catchLine2: '人と人とのご縁がつながる日。',
  bodyLines: [
    'お釈迦さまのご生誕をお祝いする「花まつり」とともに、',
    '日本と台湾の文化・心・人々が交流するフェスタです。',
    '今年で第8回。',
  ],
} as const;

export const RECRUITMENT_SECTION = {
  ariaLabel: '募集枠',
  slots: [
    {
      id: 'booth',
      ribbonLabel: 'BOOTH',
      count: 8,
      unit: '組',
      title: 'ブース出店者',
      deadlineNote: '定員になり次第締め切ります',
      tone: 'red',
    },
    {
      id: 'stage',
      ribbonLabel: 'STAGE',
      count: 8,
      unit: '組',
      title: '舞台出演者',
      deadlineNote: '定員になり次第締め切ります',
      tone: 'blue',
    },
  ] satisfies RecruitmentSlot[],
} as const;

export const BENEFITS_SECTION = {
  title: '出店・出演の特典',
  items: [
    {
      id: 'tour',
      title: '館内ツアー',
      description: '各ブースを巡りながら出店者や活動を紹介',
      color: 'red',
    },
    {
      id: 'relax',
      title: '癒しのほぐし体験 5分間優遇',
      description: '出店・出演の方向けのほぐし体験優遇',
      color: 'gold',
    },
    {
      id: 'taiwan',
      title: '台湾ツアー企画のご案内',
      description: '台湾ツアーの企画内容をご案内',
      color: 'blue',
    },
    {
      id: 'tea',
      title: '烏龍茶ワークショップ',
      description: '烏龍茶を味わうワークショップ企画',
      color: 'crimson',
    },
  ] satisfies BenefitItem[],
} as const;

export const GENRES_SECTION = {
  title: '募集ジャンル',
  tags: [
    '手作り作品',
    '飲食',
    '癒し',
    '美容',
    '健康',
    '文化体験',
    'パフォーマンス',
    '音楽・ダンス',
  ] as readonly string[],
  closingNote: 'ジャンルは問いません。あなたの活動を発信する機会です。',
} as const;

export const AUDIENCE_SECTION = {
  title: 'こんな方へ',
  items: [
    '自分の活動を知ってほしい',
    '新しい仲間と出会いたい',
    '台湾とつながりたい',
  ] as readonly string[],
} as const;

export const INSTAGRAM_SECTION = {
  ariaLabel: '公式Instagram',
  heading: '前回開催の模様はInstagramでチェック',
  description: '公式アカウント @j_tfesta で、会場やこれまでの様子をご覧いただけます。',
  handle: '@j_tfesta',
  url: 'https://www.instagram.com/j_tfesta?utm_source=ig_web_button_share_sheet&avpt=ZDNlZDc0MzIxNw==',
  buttonLabel: 'Instagramを見る',
  footerLinkLabel: '公式Instagram（@j_tfesta）',
} as const;

export const FORM_SECTION = {
  sectionId: 'apply',
  heading: '入力は1〜2分です。定員に達し次第締め切ります',
  iframeTitle: '第8回 春の花まつり 日台交流フェスタ 出店者・出演者 応募フォーム',
  loadingText: '応募フォームを読み込んでいます…',
  placeholderText: '画面に表示されると応募フォームを読み込みます',
  loadNowButton: '応募フォームを表示する',
  externalLinkLabel: 'フォームを別画面で開く',
  externalLinkNote: 'フォームが表示されない・送信できない場合は上記リンクからお開きください。',
  minHeightPx: 900,
} as const;

export const OVERVIEW_SECTION = {
  title: '開催概要',
  contactLabels: {
    phone: '電話：',
    email: 'メール：',
  },
  rows: [
    {
      id: 'date',
      label: '日時',
      value: `${EVENT_META.dateFull} ${EVENT_DETAILS.openTime}`,
    },
    {
      id: 'venue',
      label: '会場',
      value: EVENT_META.venueFull,
      note: resolveField(EVENT_DETAILS.venueAddress) ?? undefined,
    },
    {
      id: 'access',
      label: 'アクセス',
      value: resolveField(EVENT_DETAILS.access) ?? '',
    },
    {
      id: 'participationFee',
      label: '出店・出演料',
      value: resolveField(EVENT_DETAILS.participationFee) ?? '',
    },
    {
      id: 'deadline',
      label: 'お申込締切',
      value: resolveField(EVENT_DETAILS.applicationDeadline) ?? '',
      note: '定員になり次第締め切ります',
    },
    {
      id: 'fee',
      label: '入場料',
      value: resolveField(EVENT_DETAILS.admissionFee) ?? '',
    },
    {
      id: 'organizer',
      label: '主催',
      value: resolveField(EVENT_DETAILS.organizers) ?? '',
    },
    {
      id: 'contact',
      label: 'お問合せ',
      value: resolveField(EVENT_DETAILS.contactOrganization) ?? '',
      phone: {
        display: EVENT_DETAILS.contactPhoneDisplay,
        href: EVENT_DETAILS.contactPhoneHref,
        hours: EVENT_DETAILS.contactPhoneHours,
      },
      email: {
        display: EVENT_DETAILS.contactEmailDisplay,
        href: EVENT_DETAILS.contactEmailHref,
      },
    },
  ].filter((row) => hasContent(row.value)) satisfies OverviewRow[],
} as const;

export const FAQ_SECTION = {
  title: 'よくある質問',
  items: [
    {
      id: 'faq-fee',
      question: '出店料はかかるか？',
      answer: resolveField(EVENT_DETAILS.participationFee) ?? '',
    },
    {
      id: 'faq-loadin',
      question: '当日の搬入時間は？',
      answer: resolveField(EVENT_DETAILS.loadInTime) ?? '',
    },
    {
      id: 'faq-stage',
      question: '舞台の持ち時間は？',
      answer: resolveField(EVENT_DETAILS.stageDuration) ?? '',
    },
    {
      id: 'faq-kids',
      question: '子ども連れの来場は？',
      answer: resolveField(EVENT_DETAILS.childrenNotice) ?? '',
    },
  ].filter((item) => hasContent(item.question) && hasContent(item.answer)) satisfies FaqItem[],
} as const;

export const FOOTER_SECTION = {
  creditLabel: '主催・共催・後援',
  creditValue: resolveField(EVENT_DETAILS.organizers) ?? '',
  copyright: '© 第8回 春の花まつり 日台交流フェスタ',
} as const;

export const PETAL_CONFIG = [
  { id: 1, left: '6%', size: 11, duration: 15, delay: 0, opacity: 0.72 },
  { id: 2, left: '16%', size: 9, duration: 18, delay: 3.2, opacity: 0.62 },
  { id: 3, left: '28%', size: 13, duration: 16, delay: 7.4, opacity: 0.68 },
  { id: 4, left: '41%', size: 10, duration: 19, delay: 1.5, opacity: 0.58 },
  { id: 5, left: '54%', size: 12, duration: 17, delay: 9.1, opacity: 0.66 },
  { id: 6, left: '67%', size: 9, duration: 20, delay: 4.8, opacity: 0.60 },
  { id: 7, left: '78%', size: 11, duration: 15.5, delay: 11.2, opacity: 0.70 },
  { id: 8, left: '88%', size: 13, duration: 18.5, delay: 2.3, opacity: 0.64 },
  { id: 9, left: '94%', size: 10, duration: 16.5, delay: 6.6, opacity: 0.56 },
  { id: 10, left: '34%', size: 8, duration: 21, delay: 12.5, opacity: 0.55 },
] as const;
