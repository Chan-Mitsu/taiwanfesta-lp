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
  heroLead: '出店・出演者、大募集！',
  heroCta: '応募する（1〜2分）',
  stickyCta: '応募する（1〜2分）',
  formUrl: 'https://ws.formzu.net/dist/S274270592',
} as const;

/** 未確定情報（確定次第、TODO: を外して実データへ差し替えてください） */
export const EVENT_TBD = {
  // TODO: 開催時刻（開場・開始・終了）を確定させる
  openTime: 'TODO: 開催時刻未定',
  // TODO: 入場料を確定させる
  admissionFee: 'TODO: 入場料未定',
  // TODO: 応募締切日（定員達し次第の補足有無）を確定させる
  applicationDeadline: 'TODO: 応募締切日未定',
  // TODO: 主催・共催・後援の正式名称を確定させる
  organizers: 'TODO: 主催・後援未定',
  // TODO: 鶴見公会堂の住所・最寄り駅を確定させる
  venueAddress: 'TODO: 会場住所未定',
  // TODO: 出店料・出演参加費を確定させる
  participationFee: 'TODO: 参加費未定',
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
  rows: [
    {
      id: 'date',
      label: '日時',
      value: EVENT_META.dateFull,
      note: resolveField(EVENT_TBD.openTime) ?? undefined,
    },
    {
      id: 'venue',
      label: '会場',
      value: EVENT_META.venue,
      note: resolveField(EVENT_TBD.venueAddress) ?? undefined,
    },
    {
      id: 'fee',
      label: '入場料',
      value: resolveField(EVENT_TBD.admissionFee) ?? '',
    },
    {
      id: 'deadline',
      label: '応募締切',
      value: `定員になり次第締め切り（${resolveField(EVENT_TBD.applicationDeadline) ?? ''}）`,
    },
    {
      id: 'participationFee',
      label: '参加費',
      value: resolveField(EVENT_TBD.participationFee) ?? '',
    },
    {
      id: 'organizer',
      label: '主催',
      value: resolveField(EVENT_TBD.organizers) ?? '',
    },
  ].filter((row) => hasContent(row.value)) satisfies OverviewRow[],
} as const;

export const FAQ_SECTION = {
  title: 'よくある質問',
  items: [
    {
      id: 'faq-fee',
      question: '出店料はかかるか？',
      answer: resolveField(EVENT_TBD.participationFee) ?? '',
    },
    {
      id: 'faq-loadin',
      question: '当日の搬入時間は？',
      answer: resolveField(EVENT_TBD.loadInTime) ?? '',
    },
    {
      id: 'faq-stage',
      question: '舞台の持ち時間は？',
      answer: resolveField(EVENT_TBD.stageDuration) ?? '',
    },
    {
      id: 'faq-kids',
      question: '子ども連れの来場は？',
      answer: resolveField(EVENT_TBD.childrenNotice) ?? '',
    },
  ].filter((item) => hasContent(item.question) && hasContent(item.answer)) satisfies FaqItem[],
} as const;

export const FOOTER_SECTION = {
  creditLabel: '主催・共催・後援',
  creditValue: resolveField(EVENT_TBD.organizers) ?? '',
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
