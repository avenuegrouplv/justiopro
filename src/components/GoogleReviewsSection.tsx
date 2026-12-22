import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, MessageSquareQuote } from 'lucide-react';

export interface SyncedGoogleReview {
  id: string;
  authorName: string;
  authorRole?: string;
  authorUri?: string;
  text: string;
  relativePublishTimeDescription?: string;
  googleMapsUri?: string;
}

interface GoogleReviewsResponse {
  configured: boolean;
  placeName?: string;
  googleMapsUri?: string;
  reviews: SyncedGoogleReview[];
}

interface GoogleReviewsSectionProps {
  theme: 'light' | 'dark';
  showWhenEmpty?: boolean;
}

const AVATAR_COLORS = [
  'bg-[#1A73E8] text-white',
  'bg-[#188038] text-white',
  'bg-[#A142F4] text-white',
  'bg-[#E37400] text-white',
  'bg-[#D93025] text-white',
];

function getAvatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

function GoogleGLogo({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

const PINNED_REVIEWS: SyncedGoogleReview[] = [
  {
    id: 'pinned-ivars-mucenieks',
    authorName: 'Ivars Mucenieks',
    authorRole: 'Nekustamā īpašuma darījums',
    text: 'Paldies par profesionālo juridisko atbalstu nesenajā nekustamā īpašuma iegādes darījumā, kā arī par palīdzību komunikācijā ar kredītiestādi. Īpaši novērtēju rūpību, individuālo pieeju un spēju nodrošināt raitu un nepārtrauktu darījuma norisi. Noteikti iesaku arī citiem.',
  },
];

const SAMPLE_REVIEWS: SyncedGoogleReview[] = [
  {
    id: 'sample-1',
    authorName: 'Mārtiņš Ozoliņš',
    authorRole: 'SIA “Baltijas Loģistika”, valdes loceklis',
    text: 'Operatīva un ļoti skaidra pieeja parāda piedziņas jautājumā. Jau pirmajā sarunā sapratām reālos soļus un izmaksas, un rezultāts tika panākts ātrāk, nekā gaidījām.',
  },
  ...PINNED_REVIEWS,
  {
    id: 'sample-6',
    authorName: 'Arts Kļavinskis',
    authorRole: 'Līguma sagatavošana',
    text: 'Patīkami pārsteidza darba ātrums un izcilā kvalitāte. Noteikti iesaku Kaspara pakalpojumus.',
  },
];

function useSlidesPerView() {
  const [count, setCount] = useState<number>(() => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  });

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setCount(1);
      else if (window.innerWidth < 1024) setCount(2);
      else setCount(3);
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  return count;
}

function DarkReviewsCarousel({ reviews }: { reviews: SyncedGoogleReview[] }) {
  const slidesPerView = useSlidesPerView();
  const total = reviews.length;
  const canLoop = total > slidesPerView;
  const [index, setIndex] = useState<number>(0);
  const [withTransition, setWithTransition] = useState<boolean>(true);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const touchStartXRef = useRef<number | null>(null);

  const trackReviews = canLoop ? [...reviews, ...reviews] : reviews;

  useEffect(() => {
    if (!canLoop) {
      setWithTransition(false);
      setIndex(0);
    }
  }, [canLoop]);

  useEffect(() => {
    if (!canLoop || isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setWithTransition(true);
      setIndex((prev) => prev + 1);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [canLoop, isPaused, total]);

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget || e.propertyName !== 'transform') return;
    if (index >= total) {
      setWithTransition(false);
      setIndex((prev) => prev % total);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setWithTransition(true);
        });
      });
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsPaused(true);
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartXRef.current = null;
    if (canLoop && startX !== null && endX !== null) {
      const delta = endX - startX;
      if (Math.abs(delta) > 40) {
        setWithTransition(true);
        if (delta < 0) {
          setIndex((prev) => prev + 1);
        } else {
          setIndex((prev) => (prev - 1 + total) % total);
        }
      }
    }
    setIsPaused(false);
  };

  const stepPercent = 100 / slidesPerView;
  const activeDot = total > 0 ? index % total : 0;

  return (
    <div
      className="space-y-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="overflow-hidden mx-auto max-w-[90%] sm:max-w-[1036px]">
        <div
          onTransitionEnd={handleTransitionEnd}
          className={`flex items-stretch ${canLoop ? '' : 'justify-center'} ${
            withTransition ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]' : ''
          }`}
          style={{
            transform: canLoop ? `translate3d(-${index * stepPercent}%, 0, 0)` : undefined,
          }}
        >
          {trackReviews.map((review, idx) => {
            const initial = review.authorName.trim().charAt(0).toUpperCase() || 'K';
            return (
              <div
                key={`${review.id}-${idx}`}
                className="shrink-0 px-2 sm:px-2.5 flex"
                style={{ width: `${stepPercent}%` }}
              >
                <article className="w-full rounded-xl border border-[#C9A45C]/25 border-t-2 border-t-[#C9A45C]/50 bg-[radial-gradient(ellipse_at_top_right,rgba(201,164,92,0.16),transparent_60%),linear-gradient(155deg,#262E3D_0%,#1A202B_58%,#131822_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_28px_-14px_rgba(0,0,0,0.55)] hover:border-[#DFBE78]/60 transition-colors p-[18px] sm:p-5 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        aria-hidden="true"
                        className="h-9 w-9 rounded-full flex items-center justify-center text-[13px] font-semibold shrink-0 bg-[#2C3546] text-[#DFBE78] border border-[#C9A45C]/35 shadow-inner"
                      >
                        {initial}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[13px] sm:text-sm font-semibold text-slate-100 leading-snug truncate">
                          {review.authorName}
                        </div>
                        {review.authorRole && (
                          <div className="text-[11px] text-slate-300/80 leading-snug mt-0.5">
                            {review.authorRole}
                          </div>
                        )}
                      </div>
                    </div>

                    {review.googleMapsUri ? (
                      <a
                        href={review.googleMapsUri}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Skatīt atsauksmi"
                        className="shrink-0 mt-0.5 opacity-90 transition-opacity hover:opacity-100"
                      >
                        <GoogleGLogo className="h-6 w-6" />
                      </a>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="shrink-0 mt-0.5 inline-flex items-center text-[#DFBE78]/70"
                      >
                        <MessageSquareQuote className="h-5 w-5" />
                      </span>
                    )}
                  </div>

                  <p className="text-[12.5px] sm:text-[13px] leading-relaxed font-light text-slate-200/90">
                    {review.text}
                  </p>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {canLoop && (
        <div className="flex items-center justify-center gap-1.5" role="tablist" aria-label="Atsauksmju navigācija">
          {reviews.map((review, dotIdx) => {
            const isActive = dotIdx === activeDot;
            return (
              <button
                key={review.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Parādīt atsauksmi ${dotIdx + 1}`}
                onClick={() => {
                  setWithTransition(true);
                  setIndex(dotIdx);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive ? 'w-5 bg-[#DFBE78]' : 'w-1.5 bg-white/25 hover:bg-white/45'
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function GoogleReviewsSection({
  theme,
  showWhenEmpty = false,
}: GoogleReviewsSectionProps) {
  const [data, setData] = useState<GoogleReviewsResponse | null>(null);

  useEffect(() => {
    let active = true;

    const loadReviews = async () => {
      try {
        let res = await fetch('/api/google-reviews');
        let contentType = res.headers.get('content-type') || '';

        if (!res.ok || !contentType.includes('application/json')) {
          res = await fetch('/.netlify/functions/google-reviews');
          contentType = res.headers.get('content-type') || '';
        }

        if (!res.ok || !contentType.includes('application/json')) return;
        const json = (await res.json()) as GoogleReviewsResponse | null;
        if (active && json && Array.isArray(json.reviews)) {
          setData(json);
        }
      } catch {
        // Silently fall back when reviews endpoint is unavailable
      }
    };

    loadReviews();

    return () => {
      active = false;
    };
  }, []);

  const hasReviews = Boolean(data && data.configured && data.reviews.length > 0);

  if (!hasReviews && !showWhenEmpty) {
    return null;
  }

  const displayedReviews =
    hasReviews && data
      ? [
          ...data.reviews,
          ...PINNED_REVIEWS.filter(
            (pinned) =>
              !data.reviews.some(
                (r) => r.authorName.trim().toLowerCase() === pinned.authorName.trim().toLowerCase(),
              ),
          ),
        ]
      : SAMPLE_REVIEWS;
  const isDark = theme === 'dark';

  return (
    <section
      id="google-atsauksmes"
      className={
        isDark
          ? 'border-t border-white/10 bg-[#181D26] py-11 sm:py-14 text-slate-200'
          : 'border-y border-black/15 bg-[#E3E7EC] py-14 sm:py-18 text-slate-900'
      }
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-7">
        <div
          className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 ${
            isDark ? 'mx-auto max-w-[90%] sm:max-w-[1036px]' : ''
          }`}
        >
          <h2
            className={`inline-flex items-center gap-3 text-2xl sm:text-4xl font-semibold tracking-tight ${
              isDark ? 'jp-landing-display text-white' : 'text-[#0B1F33]'
            }`}
          >
            <MessageSquareQuote
              className={`h-6 w-6 sm:h-7 sm:w-7 shrink-0 ${
                isDark ? 'text-[#DFBE78]' : 'text-[#7A591C]'
              }`}
              aria-hidden="true"
            />
            <span>Klientu atsauksmes</span>
          </h2>

          {hasReviews && data?.googleMapsUri && (
            <a
              href={data.googleMapsUri}
              target="_blank"
              rel="noopener noreferrer"
              className={
                isDark
                  ? 'jp-landing-secondary-btn inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#DFBE78] whitespace-nowrap shrink-0'
                  : 'inline-flex items-center justify-center gap-2 rounded-xl border border-black/25 bg-[#0B1F33] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#122B45] hover:border-[#C9A45C] transition-colors whitespace-nowrap shrink-0'
              }
            >
              <GoogleGLogo className="h-4 w-4 shrink-0" />
              <span>Skatīt profilā</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#DFBE78] shrink-0" aria-hidden="true" />
            </a>
          )}
        </div>

        {isDark ? (
          <DarkReviewsCarousel reviews={displayedReviews} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {displayedReviews.map((review) => {
              const initial = review.authorName.trim().charAt(0).toUpperCase() || 'K';
              return (
                <article
                  key={review.id}
                  className="rounded-2xl border border-[#DADCE0] bg-white p-6 shadow-sm flex flex-col gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        aria-hidden="true"
                        className={`h-10 w-10 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 ${getAvatarColor(
                          review.authorName,
                        )}`}
                      >
                        {initial}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm sm:text-[15px] font-semibold text-[#202124] leading-snug truncate">
                          {review.authorName}
                        </div>
                        {review.authorRole && (
                          <div className="text-xs text-[#5F6368] leading-snug mt-0.5">
                            {review.authorRole}
                          </div>
                        )}
                      </div>
                    </div>

                    {review.googleMapsUri ? (
                      <a
                        href={review.googleMapsUri}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Skatīt atsauksmi"
                        className="shrink-0 mt-0.5 transition-opacity hover:opacity-80"
                      >
                        <GoogleGLogo className="h-5 w-5" />
                      </a>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="shrink-0 mt-0.5 inline-flex items-center text-[#7A591C]/75"
                      >
                        <MessageSquareQuote className="h-5 w-5" />
                      </span>
                    )}
                  </div>

                  <p className="text-sm leading-relaxed font-normal text-[#3C4043]">
                    {review.text}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
