import React, { useEffect, useState } from 'react';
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

const SAMPLE_REVIEWS: SyncedGoogleReview[] = [
  {
    id: 'sample-1',
    authorName: 'Mārtiņš Ozoliņš',
    authorRole: 'SIA “Baltijas Loģistika”, valdes loceklis',
    text: 'Operatīva un ļoti skaidra pieeja parāda piedziņas jautājumā. Jau pirmajā sarunā sapratām reālos soļus un izmaksas, un rezultāts tika panākts ātrāk, nekā gaidījām.',
  },
  {
    id: 'sample-2',
    authorName: 'Laura Bērziņa',
    authorRole: 'Northline Digital LLC, līdzdibinātāja',
    text: 'Lieliska sadarbība uzņēmuma dibināšanā ASV. Visi dokumenti tika sakārtoti precīzi, bez liekas birokrātijas, un uz visiem jautājumiem saņēmām saprotamas atbildes.',
  },
  {
    id: 'sample-3',
    authorName: 'Andris Kalniņš',
    authorRole: 'SIA “Nordic Trade Group”, direktors',
    text: 'Uzticams juridiskais atbalsts ikdienas līgumu un biznesa jautājumos. Vērtīgi, ka risinājumi vienmēr ir praktiski un pielāgoti uzņēmuma reālajai situācijai.',
  },
];

export default function GoogleReviewsSection({
  theme,
  showWhenEmpty = false,
}: GoogleReviewsSectionProps) {
  const [data, setData] = useState<GoogleReviewsResponse | null>(null);

  useEffect(() => {
    let active = true;

    fetch('/api/google-reviews')
      .then((res) => (res.ok ? res.json() : null))
      .then((json: GoogleReviewsResponse | null) => {
        if (active && json && Array.isArray(json.reviews)) {
          setData(json);
        }
      })
      .catch(() => {
        // Silently fall back when reviews endpoint is unavailable
      });

    return () => {
      active = false;
    };
  }, []);

  const hasReviews = Boolean(data && data.configured && data.reviews.length > 0);

  if (!hasReviews && !showWhenEmpty) {
    return null;
  }

  const displayedReviews = hasReviews && data ? data.reviews : SAMPLE_REVIEWS;
  const isDark = theme === 'dark';

  return (
    <section
      id="google-atsauksmes"
      className={
        isDark
          ? 'border-t border-white/10 bg-[#181D26] py-12 sm:py-16 text-slate-200'
          : 'border-y border-black/15 bg-[#E3E7EC] py-14 sm:py-18 text-slate-900'
      }
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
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
                    <span className="shrink-0 mt-0.5 inline-flex items-center">
                      <GoogleGLogo className="h-5 w-5" />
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
      </div>
    </section>
  );
}
