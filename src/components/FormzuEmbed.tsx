import { ExternalLink, Loader2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { EVENT_META, FORM_SECTION } from '../data/event';
import { CornerRedCloud } from './FestiveArt';

interface FormzuEmbedProps {
  /** 応募ボタンクリックなどで即座に読み込みを開始するフラグ */
  forceLoad?: boolean;
}

export function FormzuEmbed({ forceLoad = false }: FormzuEmbedProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(forceLoad);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (forceLoad) {
      setShouldLoad(true);
    }
  }, [forceLoad]);

  useEffect(() => {
    if (shouldLoad) return;
    const target = containerRef.current;
    if (!target) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px 0px' },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <section
      id={FORM_SECTION.sectionId}
      aria-labelledby="form-section-heading"
      className="relative scroll-mt-6 px-4 py-10 sm:px-6 sm:py-12"
    >
      <div className="relative mx-auto max-w-4xl rounded-xl border-2 border-[#E3B469] bg-[#FFF8EE] p-4 shadow-[0_8px_28px_rgba(120,48,22,0.08)] sm:p-6">
        <CornerRedCloud className="absolute -top-3 -right-2 h-6 w-14 sm:-top-3.5 sm:-right-3 sm:h-7 sm:w-16" />
        <CornerRedCloud className="absolute -bottom-3 -left-2 h-6 w-14 -scale-x-100 sm:-bottom-3.5 sm:-left-3 sm:h-7 sm:w-16" />

        <h2
          id="form-section-heading"
          className="text-balance text-center font-serif text-base font-bold leading-relaxed text-[#A62217] sm:text-xl"
        >
          {FORM_SECTION.heading}
        </h2>

        <div
          ref={containerRef}
          className="relative mt-4 overflow-hidden rounded-lg border border-[#DCC6AD] bg-white"
          style={{ minHeight: `${FORM_SECTION.minHeightPx}px` }}
        >
          {shouldLoad ? (
            <>
              {!isLoaded && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#FFFDF9] px-6 text-center">
                  <Loader2 className="h-6 w-6 animate-spin text-[#E0402F]" aria-hidden="true" />
                  <p className="text-sm font-medium text-[#5C453E]">{FORM_SECTION.loadingText}</p>
                  <a
                    href={EVENT_META.formUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 text-sm font-bold text-[#2F5D8A] underline underline-offset-4 hover:text-[#1E4266]"
                  >
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{FORM_SECTION.externalLinkLabel}</span>
                  </a>
                </div>
              )}
              <iframe
                src={EVENT_META.formUrl}
                title={FORM_SECTION.iframeTitle}
                width="100%"
                height={FORM_SECTION.minHeightPx}
                onLoad={() => setIsLoaded(true)}
                sandbox="allow-forms allow-scripts allow-same-origin allow-popups"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full border-0 bg-white"
                style={{ minHeight: `${FORM_SECTION.minHeightPx}px` }}
              />
            </>
          ) : (
            <div
              className="flex flex-col items-center justify-center gap-4 px-6 text-center"
              style={{ minHeight: `${FORM_SECTION.minHeightPx}px` }}
            >
              <p className="text-sm font-medium text-[#5C453E]">{FORM_SECTION.placeholderText}</p>
              <button
                type="button"
                onClick={() => setShouldLoad(true)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#E0402F] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#C63222] active:scale-[0.98]"
              >
                {FORM_SECTION.loadNowButton}
              </button>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-col items-center gap-1.5 text-center">
          <a
            href={EVENT_META.formUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-bold text-[#2F5D8A] underline underline-offset-4 transition-colors hover:bg-[#2F5D8A]/8 hover:text-[#1E4266]"
          >
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{FORM_SECTION.externalLinkLabel}</span>
          </a>
          <p className="text-xs leading-relaxed text-[#5C453E]">{FORM_SECTION.externalLinkNote}</p>
        </div>
      </div>
    </section>
  );
}
