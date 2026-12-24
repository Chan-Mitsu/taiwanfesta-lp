import { Camera, Check, ChevronRight, ExternalLink, Flower2, Landmark, Plane } from 'lucide-react';
import { useCallback, useState } from 'react';
import {
  CloudMotif,
  CornerSakuraAccent,
  FallingPetals,
  FestivalLantern,
  HeroStageAndSteam,
  OrnamentalSectionHeading,
  SakuraBranch,
  SpringHillHorizon,
  TeapotIcon,
} from './components/FestiveArt';
import { FormzuEmbed } from './components/FormzuEmbed';
import {
  AUDIENCE_SECTION,
  BENEFITS_SECTION,
  type BenefitIconKey,
  EVENT_META,
  FAQ_SECTION,
  FOOTER_SECTION,
  FORM_SECTION,
  GENRES_SECTION,
  GREETING_SECTION,
  hasContent,
  INSTAGRAM_SECTION,
  OVERVIEW_SECTION,
  RECRUITMENT_SECTION,
} from './data/event';

function BenefitIcon({ iconKey }: { iconKey: BenefitIconKey }) {
  switch (iconKey) {
    case 'tour':
      return <Landmark className="h-7 w-7" strokeWidth={2} aria-hidden="true" />;
    case 'relax':
      return <Flower2 className="h-7 w-7" strokeWidth={2} aria-hidden="true" />;
    case 'taiwan':
      return <Plane className="h-7 w-7" strokeWidth={2} aria-hidden="true" />;
    case 'tea':
      return <TeapotIcon className="h-7 w-7" />;
  }
}

const BENEFIT_COLOR_MAP = {
  red: 'bg-[#D62E1F] text-white shadow-[0_6px_16px_rgba(214,46,31,0.28)]',
  gold: 'bg-[#D9941E] text-white shadow-[0_6px_16px_rgba(217,148,30,0.30)]',
  blue: 'bg-[#2F5D8A] text-white shadow-[0_6px_16px_rgba(47,93,138,0.28)]',
  crimson: 'bg-[#B92619] text-white shadow-[0_6px_16px_rgba(185,38,25,0.28)]',
} as const;

export default function App() {
  const [eagerLoadForm, setEagerLoadForm] = useState(false);

  const handleJumpToForm = useCallback(() => {
    setEagerLoadForm(true);
    const el = document.getElementById(FORM_SECTION.sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="washi-surface relative min-h-screen overflow-x-clip text-[#2B1C18]">
      <FallingPetals />

      {/* 1. ファーストビュー */}
      <header className="hero-night-bg relative overflow-hidden pt-7 pb-20 text-white sm:pt-12 sm:pb-28">
        {/* Corner cherry blossom branches */}
        <SakuraBranch className="absolute -top-2 -left-6 h-28 w-44 sm:-top-3 sm:-left-4 sm:h-40 sm:w-64" />
        <SakuraBranch
          flip
          className="absolute -top-2 -right-6 h-28 w-44 sm:-top-3 sm:-right-4 sm:h-40 sm:w-64"
        />

        {/* Hanging lanterns */}
        <FestivalLantern
          size="md"
          className="absolute top-6 left-2 sm:top-8 sm:left-[8%] lg:left-[14%]"
        />
        <FestivalLantern
          size="lg"
          className="absolute top-2 right-1 sm:top-5 sm:right-[7%] lg:right-[13%]"
        />
        <FestivalLantern
          size="sm"
          className="hidden sm:block sm:absolute sm:top-28 sm:left-[17%] lg:left-[22%]"
        />
        <FestivalLantern
          size="sm"
          className="hidden sm:block sm:absolute sm:top-32 sm:right-[18%] lg:right-[23%]"
        />

        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 text-center">
          {/* Edition */}
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-[#F2B33D]/80 sm:w-12" />
            <p className="font-serif text-lg font-bold tracking-[0.14em] text-[#F2B33D] sm:text-2xl">
              {EVENT_META.edition}
            </p>
            <span aria-hidden="true" className="h-px w-8 bg-[#F2B33D]/80 sm:w-12" />
          </div>

          {/* Main title (bold serif) */}
          <h1 className="mt-2 font-serif font-black tracking-wide text-[#FFF9EE] drop-shadow-[0_3px_12px_rgba(0,0,0,0.55)]">
            <span className="block text-[clamp(2.25rem,9.5vw,4.25rem)] leading-[1.12]">
              {EVENT_META.titleMain}
            </span>
            <span className="mt-1 block text-[clamp(1.65rem,6.8vw,3.15rem)] leading-[1.18] tracking-[0.06em]">
              {EVENT_META.titleSub}
            </span>
          </h1>

          {/* Date (extra-bold sans) */}
          <div className="mt-4 flex items-baseline justify-center gap-2 sm:mt-5">
            <span className="font-sans text-[clamp(2rem,8.8vw,3.5rem)] font-black leading-none tracking-[0.03em] text-[#F2B33D] tabular-nums drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
              {EVENT_META.dateDisplayHero}
            </span>
            <span className="font-sans text-lg font-black tracking-[0.08em] text-[#F8D88A] sm:text-2xl">
              {EVENT_META.weekdayHero}
            </span>
          </div>

          {/* Venue */}
          <div className="mt-2.5 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-[#FFF9EE]/65 sm:w-10" />
            <p className="font-serif text-lg font-bold tracking-[0.14em] text-[#FFF9EE] sm:text-2xl">
              {EVENT_META.venue}
            </p>
            <span aria-hidden="true" className="h-px w-6 bg-[#FFF9EE]/65 sm:w-10" />
          </div>

          {/* Lead */}
          <p className="mt-3.5 font-sans text-[clamp(1.2rem,5.2vw,1.95rem)] font-black tracking-[0.04em] text-[#FFF9EE] drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] sm:mt-4">
            {EVENT_META.heroLead}
          </p>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={handleJumpToForm}
            className="mt-5 inline-flex min-h-[50px] w-full max-w-[300px] items-center justify-center gap-2 rounded-full border-2 border-[#F8D17B] bg-gradient-to-b from-[#EE4F3A] to-[#C8291A] px-7 py-3 text-base font-bold tracking-[0.04em] text-white shadow-[0_8px_22px_rgba(0,0,0,0.4)] transition-transform duration-150 hover:from-[#F25A45] hover:to-[#B82215] active:scale-[0.98] sm:mt-6 sm:max-w-[320px] sm:text-lg"
          >
            <span className="whitespace-nowrap">{EVENT_META.heroCta}</span>
            <ChevronRight className="h-5 w-5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>

        <HeroStageAndSteam />
      </header>

      <main className="relative z-10">
        {/* 2. ごあいさつ */}
        <section
          aria-label={GREETING_SECTION.ariaLabel}
          className="relative px-4 pt-6 pb-8 text-center sm:px-6 sm:pt-10 sm:pb-12"
        >
          <CloudMotif className="absolute top-2 -left-4 hidden h-10 w-28 sm:block lg:left-[6%]" opacity={0.35} />
          <CloudMotif className="absolute top-12 -right-4 hidden h-11 w-32 sm:block lg:right-[6%]" opacity={0.32} />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-balance font-serif text-[clamp(1.25rem,5vw,1.9rem)] font-bold leading-[1.45] text-[#2B1C18]">
              <span className="block">{GREETING_SECTION.catchLine1}</span>
              <span className="block">{GREETING_SECTION.catchLine2}</span>
            </h2>

            <div className="mx-auto mt-5 space-y-1.5 text-[15px] leading-[1.75] font-medium text-[#3D2A24] sm:text-base">
              {GREETING_SECTION.bodyLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        </section>

        {/* 3. 募集枠（8組 × 2 を画面最大の数字で表示） */}
        <section
          aria-label={RECRUITMENT_SECTION.ariaLabel}
          className="relative px-3 py-6 sm:px-6 sm:py-8"
        >
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 min-[360px]:grid-cols-2 min-[360px]:gap-3 sm:gap-6">
            {RECRUITMENT_SECTION.slots.map((slot) => {
              const isRed = slot.tone === 'red';
              return (
                <div
                  key={slot.id}
                  className={`festival-frame relative flex flex-col items-center border-2 px-2.5 pt-7 pb-5 text-center shadow-[0_6px_20px_rgba(68,36,24,0.07)] sm:px-6 sm:pt-9 sm:pb-7 ${
                    isRed
                      ? 'border-[#C93627] bg-gradient-to-b from-[#FFF6F2] to-[#FCEEE7]'
                      : 'border-[#2F5D8A] bg-gradient-to-b from-[#F4F8FB] to-[#EBF1F6]'
                  }`}
                >
                  {/* Ornamental inner hairline border */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-1.5 rounded border ${
                      isRed ? 'border-[#E9B9A6]/80' : 'border-[#A7BDD1]/80'
                    }`}
                  />

                  {/* Subtle corner sakura accents */}
                  <CornerSakuraAccent
                    color={isRed ? '#F5B4BA' : '#B8CDE0'}
                    className="absolute top-1.5 left-1.5 h-10 w-10 sm:h-14 sm:w-14"
                  />
                  <CornerSakuraAccent
                    color={isRed ? '#F5B4BA' : '#B8CDE0'}
                    className="absolute right-1.5 bottom-1.5 h-10 w-10 rotate-180 sm:h-14 sm:w-14"
                  />

                  {/* Ribbon banner */}
                  <div
                    className={`festival-ribbon absolute -top-3.5 left-1/2 -translate-x-1/2 px-7 py-1 text-xs font-bold tracking-[0.14em] text-white sm:-top-4 sm:px-10 sm:py-1.5 sm:text-sm ${
                      isRed
                        ? 'bg-gradient-to-b from-[#CF3424] to-[#9E2216]'
                        : 'bg-gradient-to-b from-[#366899] to-[#23496E]'
                    }`}
                  >
                    {slot.ribbonLabel}
                  </div>

                  {/* Dominant count — largest typography on the page */}
                  <div className="relative z-10 flex items-baseline justify-center gap-0.5 sm:gap-1">
                    <span className="font-serif text-[clamp(3.15rem,14vw,5.75rem)] font-black leading-none text-[#D02619] tabular-nums">
                      {slot.count}
                    </span>
                    <span className="font-serif text-[clamp(1.6rem,6.5vw,2.75rem)] font-bold leading-none text-[#D02619]">
                      {slot.unit}
                    </span>
                  </div>

                  <p className="relative z-10 mt-2 font-sans text-base font-black text-[#2B1C18] sm:mt-3 sm:text-2xl">
                    {slot.title}
                  </p>

                  <p
                    className={`relative z-10 mt-2 border-b pb-0.5 text-[11px] font-bold leading-snug sm:text-sm ${
                      isRed
                        ? 'border-[#C93627]/70 text-[#2B1C18]'
                        : 'border-[#2F5D8A]/70 text-[#2B1C18]'
                    }`}
                  >
                    {slot.deadlineNote}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. 出店・出演の特典 */}
        <section
          aria-labelledby="benefits-heading"
          className="relative px-4 py-8 sm:px-6 sm:py-11"
        >
          <div className="mx-auto max-w-4xl">
            <OrnamentalSectionHeading title={BENEFITS_SECTION.title} />
            <span id="benefits-heading" className="sr-only">
              {BENEFITS_SECTION.title}
            </span>

            <ul className="mt-7 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-6 md:grid-cols-4">
              {BENEFITS_SECTION.items.map((item) => (
                <li key={item.id} className="flex flex-col items-center text-center">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-full sm:h-20 sm:w-20 ${BENEFIT_COLOR_MAP[item.color]}`}
                  >
                    <BenefitIcon iconKey={item.id} />
                  </div>
                  <h3 className="mt-3 text-sm font-bold leading-snug text-[#2B1C18] sm:text-[15px]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C453E] sm:text-[13px]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. 募集ジャンル */}
        <section
          aria-label={GENRES_SECTION.title}
          className="relative px-4 py-8 sm:px-6 sm:py-10"
        >
          <div className="mx-auto max-w-4xl text-center">
            <OrnamentalSectionHeading title={GENRES_SECTION.title} />

            <ul className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              {GENRES_SECTION.tags.map((genre) => (
                <li
                  key={genre}
                  className="inline-flex min-h-[38px] items-center justify-center rounded-full bg-[#2F5D8A] px-4 py-1.5 text-sm font-bold tracking-[0.02em] text-white shadow-[0_3px_10px_rgba(47,93,138,0.22)]"
                >
                  {genre}
                </li>
              ))}
            </ul>

            <p className="mt-5 text-balance text-sm font-bold leading-relaxed text-[#2B1C18] sm:text-base">
              {GENRES_SECTION.closingNote}
            </p>
          </div>
        </section>

        {/* 6. こんな方へ */}
        <section
          aria-label={AUDIENCE_SECTION.title}
          className="relative overflow-hidden pt-6 sm:pt-8"
        >
          <div className="mx-auto max-w-2xl px-5 sm:px-6">
            <h2 className="font-serif text-xl font-bold text-[#2B1C18] sm:text-2xl">
              {AUDIENCE_SECTION.title}
            </h2>

            <ul className="mt-4 space-y-3">
              {AUDIENCE_SECTION.items.map((item) => (
                <li key={item} className="flex items-center gap-3 text-base font-bold text-[#2B1C18] sm:text-lg">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#E0402F] text-white shadow-sm">
                    <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <SpringHillHorizon />
        </section>

        {/* 公式Instagram案内 */}
        {hasContent(INSTAGRAM_SECTION.url) && (
          <section
            aria-label={INSTAGRAM_SECTION.ariaLabel}
            className="relative px-4 pt-8 pb-2 sm:px-6 sm:pt-10"
          >
            <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-5 overflow-hidden rounded-xl border border-[#E3B469] bg-[#FFF8EE] px-5 py-6 text-center shadow-[0_6px_20px_rgba(120,48,22,0.06)] sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-7 sm:text-left">
              <CornerSakuraAccent
                color="#F5B4BA"
                className="pointer-events-none absolute -top-1 -left-1 h-11 w-11 opacity-75 sm:h-14 sm:w-14"
              />
              <div className="relative z-10 flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E0402F] via-[#D94D2B] to-[#F2B33D] text-white shadow-[0_6px_16px_rgba(224,64,47,0.26)]">
                  <Camera className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-balance font-serif text-lg font-bold leading-snug text-[#2B1C18] sm:text-xl">
                    {INSTAGRAM_SECTION.heading}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C453E] sm:text-sm">
                    {INSTAGRAM_SECTION.description}
                  </p>
                </div>
              </div>

              <a
                href={INSTAGRAM_SECTION.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#2F5D8A] px-7 py-2.5 text-sm font-bold text-white shadow-[0_6px_16px_rgba(47,93,138,0.24)] transition-colors duration-150 hover:bg-[#23496E] active:scale-[0.98] whitespace-nowrap sm:w-auto sm:text-base"
              >
                <span className="whitespace-nowrap">{INSTAGRAM_SECTION.buttonLabel}</span>
                <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
              </a>
            </div>
          </section>
        )}

        {/* 7. 応募フォーム（Formzu遅延埋め込み + 別画面リンク） */}
        <FormzuEmbed forceLoad={eagerLoadForm} />

        {/* 8. 開催概要 & 9. よくある質問 */}
        {(OVERVIEW_SECTION.rows.length > 0 || FAQ_SECTION.items.length > 0) && (
          <section className="relative px-4 pt-2 pb-12 sm:px-6 sm:pb-16">
            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
              {/* 8. 開催概要 */}
              {OVERVIEW_SECTION.rows.length > 0 && (
                <div className="overflow-hidden rounded-xl border border-[#E3B469] bg-[#FFF8EE] shadow-[0_6px_20px_rgba(120,48,22,0.06)]">
                  <h2 className="bg-gradient-to-r from-[#9F2217] to-[#B92D1E] px-5 py-3 font-serif text-lg font-bold text-white">
                    {OVERVIEW_SECTION.title}
                  </h2>
                  <table className="w-full border-collapse text-left text-sm">
                    <tbody>
                      {OVERVIEW_SECTION.rows.map((row) => (
                        <tr
                          key={row.id}
                          className="border-b border-[#E7D4BC] last:border-b-0"
                        >
                          <th
                            scope="row"
                            className="w-28 py-3.5 pr-3 pl-5 align-top font-bold text-[#2B1C18] whitespace-nowrap sm:w-32"
                          >
                            {row.label}
                          </th>
                          <td className="py-3.5 pr-5 text-[#2B1C18] tabular-nums">
                            <span className="block font-medium leading-relaxed">{row.value}</span>
                            {row.note && (
                              <span className="mt-0.5 block text-xs leading-relaxed text-[#5C453E]">
                                {row.note}
                              </span>
                            )}
                            {row.phone && (
                              <span className="mt-0.5 flex flex-wrap items-center gap-x-1 text-xs leading-relaxed text-[#5C453E] sm:text-sm">
                                <span>{OVERVIEW_SECTION.contactLabels.phone}</span>
                                <a
                                  href={row.phone.href}
                                  className="inline-flex min-h-[44px] items-center font-medium text-[#2F5D8A] underline underline-offset-2 hover:text-[#1E4266]"
                                >
                                  {row.phone.display}
                                </a>
                                {row.phone.hours && <span>（{row.phone.hours}）</span>}
                              </span>
                            )}
                            {row.email && (
                              <span className="flex flex-wrap items-center gap-x-1 text-xs leading-relaxed text-[#5C453E] sm:text-sm">
                                <span>{OVERVIEW_SECTION.contactLabels.email}</span>
                                <a
                                  href={row.email.href}
                                  className="inline-flex min-h-[44px] items-center break-all font-medium text-[#2F5D8A] underline underline-offset-2 hover:text-[#1E4266]"
                                >
                                  {row.email.display}
                                </a>
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* 9. よくある質問 */}
              {FAQ_SECTION.items.length > 0 && (
                <div className="overflow-hidden rounded-xl border border-[#E3B469] bg-[#FFF8EE] shadow-[0_6px_20px_rgba(120,48,22,0.06)]">
                  <h2 className="bg-gradient-to-r from-[#9F2217] to-[#B92D1E] px-5 py-3 font-serif text-lg font-bold text-white">
                    {FAQ_SECTION.title}
                  </h2>
                  <dl className="divide-y divide-[#E7D4BC]">
                    {FAQ_SECTION.items.map((item) => (
                      <div key={item.id} className="px-5 py-3.5">
                        <dt className="flex items-start gap-2.5 text-sm font-bold text-[#2B1C18]">
                          <span
                            aria-hidden="true"
                            className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D62E1F] text-[11px] font-black text-white"
                          >
                            Q
                          </span>
                          <span className="leading-snug">{item.question}</span>
                        </dt>
                        <dd className="mt-1.5 pl-7 text-xs font-medium leading-relaxed text-[#5C453E] sm:text-sm">
                          {item.answer}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      {/* 10. フッター */}
      <footer className="relative overflow-hidden bg-gradient-to-b from-[#9E2118] to-[#6F140E] px-4 pt-8 pb-28 text-center text-white sm:pt-10 sm:pb-24">
        <SakuraBranch
          tone="soft"
          className="pointer-events-none absolute -bottom-4 -left-8 h-24 w-36 opacity-80 sm:h-32 sm:w-48"
        />
        <SakuraBranch
          flip
          tone="soft"
          className="pointer-events-none absolute -right-8 -bottom-4 h-24 w-36 opacity-80 sm:h-32 sm:w-48"
        />

        <div className="relative z-10 mx-auto max-w-2xl space-y-2">
          {hasContent(INSTAGRAM_SECTION.url) && (
            <div>
              <a
                href={INSTAGRAM_SECTION.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 text-xs font-bold text-[#FFE9D6] underline underline-offset-4 transition-colors hover:text-white sm:text-sm"
              >
                <Camera className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{INSTAGRAM_SECTION.footerLinkLabel}</span>
              </a>
            </div>
          )}
          {hasContent(FOOTER_SECTION.creditValue) && (
            <p className="text-xs font-medium leading-relaxed text-[#FFE9D6] sm:text-sm">
              {FOOTER_SECTION.creditLabel}：{FOOTER_SECTION.creditValue}
            </p>
          )}
          <p className="text-xs font-bold tracking-[0.04em] text-white/95 sm:text-sm">
            {FOOTER_SECTION.copyright}
          </p>
        </div>
      </footer>

      {/* 固定CTA（画面下・コンパクト高さで15%未満を維持） */}
      <div className="fixed inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#2B1C18]/75 via-[#2B1C18]/35 to-transparent px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:inset-x-auto md:right-6 md:bottom-6 md:bg-none md:p-0">
        <button
          type="button"
          onClick={handleJumpToForm}
          className="mx-auto flex min-h-[48px] w-full max-w-sm items-center justify-center gap-2 rounded-full border-2 border-[#F8D17B] bg-gradient-to-b from-[#EE4F3A] to-[#C8291A] px-7 py-2.5 text-base font-bold text-white shadow-[0_8px_24px_rgba(43,28,24,0.38)] transition-transform duration-150 hover:from-[#F25A45] hover:to-[#B82215] active:scale-[0.98] md:w-auto"
        >
          <span className="whitespace-nowrap">{EVENT_META.stickyCta}</span>
          <ChevronRight className="h-5 w-5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
