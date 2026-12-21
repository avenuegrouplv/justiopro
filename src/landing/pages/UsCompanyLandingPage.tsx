import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Landmark,
  FileCheck,
  MapPin,
  CreditCard,
  MessageSquare,
  ArrowDown,
  ShieldCheck,
  Building2,
  ClipboardList,
  ShoppingCart,
  Laptop,
  Users,
  Globe2,
  Phone,
  Mail,
  ArrowUpRight,
  HelpCircle,
  Check,
  Info,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PolicyModalType } from '../../types';
import { LANDING_WHATSAPP_MESSAGES } from '../config/whatsapp';
import LandingLayout, { LandingNavAnchor } from '../components/LandingLayout';
import LandingSEOHead, { SEOFaqItem } from '../components/LandingSEOHead';
import WhatsAppButton from '../components/WhatsAppButton';
import ApplyFormButton from '../components/ApplyFormButton';
import usCorporateMonochromeBackdrop from '../../assets/images/us_corporate_monochrome_scene_1797686047118.jpg';

interface UsCompanyLandingPageProps {
  onOpenPolicy: (type: PolicyModalType) => void;
}

const NAV_ANCHORS: LandingNavAnchor[] = [
  { id: 'apraksts', label: 'Pakalpojums' },
  { id: 'pakalpojumi', label: 'Pakalpojumi' },
  { id: 'process', label: 'Process' },
  { id: 'buj', label: 'BUJ' },
];

const HERO_DELIVERABLE_SUMMARY = [
  {
    icon: Building2,
    label: 'LLC reģistrācija',
    note: 'Delavēras štatā individuāli vai partnerībā',
  },
  {
    icon: FileCheck,
    label: 'EIN numura iegūšana',
    note: 'Atsevišķa pieteikuma organizēšana IRS',
  },
  {
    icon: MapPin,
    label: 'Reģistrētais aģents un adrese',
    note: 'Atbilstoši Delavēras štata prasībām',
  },
  {
    icon: Landmark,
    label: 'Biznesa bankas konts',
    note: 'Nepieciešamo pieteikumu un dokumentu iesniegšana',
  },
  {
    icon: CreditCard,
    label: 'Stripe pieslēgšana',
    note: 'Sagatavošanās tiešsaistes maksājumiem',
  },
  {
    icon: MessageSquare,
    label: 'Atbalsts pēc reģistrācijas',
    note: 'Juridiskie un administratīvie jautājumi',
  },
];

const WHY_JUSTIOPRO_US = [
  {
    num: '01',
    title: 'Viss vienuviet',
    desc: 'koordinējam nepieciešamo pakalpojumu sniedzēju iesaisti un ar uzņēmuma dibināšanu saistītos procesus.',
  },
  {
    num: '02',
    title: 'Individuāla pieeja',
    desc: 'izvērtējam Jūsu biznesa ieceri, dibinātāju skaitu un plānoto uzņēmuma darbības modeli.',
  },
  {
    num: '03',
    title: 'Praktisks atbalsts',
    desc: 'palīdzam sagatavot nepieciešamos dokumentus un organizēt EIN numura, bankas konta un Stripe pieslēgšanas procesus.',
  },
  {
    num: '04',
    title: 'Skaidri sadarbības nosacījumi',
    desc: 'pirms pakalpojuma uzsākšanas pārrunājam veicamos darbus, nepieciešamos dokumentus, termiņus un izmaksas.',
  },
  {
    num: '05',
    title: 'Ērta attālināta sadarbība',
    desc: 'visu procesu iespējams organizēt attālināti, sazinoties latviešu, krievu vai angļu valodā.',
  },
];

const US_SERVICES_BENTO = [
  {
    num: '01',
    spanClass: 'lg:col-span-7',
    icon: Building2,
    title: 'Uzņēmuma reģistrācija ASV (Delavērā)',
    desc: 'Sagatavojam uzņēmuma (LLC) dibināšanai nepieciešamos pieteikumus un dokumentus. Pakalpojums paredzēts gan individuāliem dibinātājiem, gan uzņēmumiem ar vairākiem dalībniekiem.',
  },
  {
    num: '02',
    spanClass: 'lg:col-span-5',
    icon: FileCheck,
    title: 'EIN nodokļu identifikācijas numura iegūšana',
    desc: 'Sagatavojam nepieciešamos pieteikumus un dokumentus ASV federālā darba devēja identifikācijas numura (EIN) saņemšanai. Šis numurs tiek piešķirts atsevišķā procedūrā pēc uzņēmuma reģistrācijas.',
  },
  {
    num: '03',
    spanClass: 'lg:col-span-5',
    icon: MapPin,
    title: 'Juridiskās adreses noformēšana',
    desc: 'Organizējam Delavēras štatā uzņēmuma juridiskās adreses nodrošināšanu atbilstoši attiecīgā štata prasībām.',
  },
  {
    num: '04',
    spanClass: 'lg:col-span-7',
    icon: Landmark,
    title: 'Biznesa bankas konta atvēršana',
    desc: 'Sagatavojam biznesa bankas konta atvēršanai nepieciešamos pieteikumus un dokumentus, vajadzības gadījumā vedam pārrunas ar konkrētā maksājumu pakalpojuma sniedzējiem.',
  },
  {
    num: '05',
    spanClass: 'lg:col-span-7',
    icon: CreditCard,
    title: 'Stripe biznesa konta izveide un pieslēgšana',
    desc: 'Palīdzam atvērt Stripe maksājumu kontu un pieslēgšanu. Sniedzam atbalstu, lai uzņēmums varētu uzsākt tiešsaistes maksājumu pieņemšanu.',
  },
  {
    num: '06',
    spanClass: 'lg:col-span-5',
    icon: MessageSquare,
    title: 'Atbalsts uzņēmuma darbībai pēc reģistrācijas',
    desc: 'Sniedzam konsultācijas par turpmākajiem soļiem pēc uzņēmuma dibināšanas, tostarp par uzņēmuma dokumentāciju, administratīvajām prasībām un juridiskajiem jautājumiem, kas saistīti ar uzņēmuma darbību ASV.',
  },
];

const US_PROCESS_STEPS = [
  {
    step: '01',
    icon: ClipboardList,
    title: 'Sākotnējā konsultācija un biznesa ieceres izvērtēšana',
    desc: 'Noskaidrojam Jūsu biznesa modeli, plānoto darbības jomu, dibinātāju skaitu un citus būtiskus apstākļus. Pārrunājam uzņēmuma dibināšanas procesu, nepieciešamo informāciju un turpmākos soļus.',
  },
  {
    step: '02',
    icon: Building2,
    title: 'Dokumentu sagatavošana un LLC reģistrācija',
    desc: 'Sagatavojam uzņēmuma dibināšanai nepieciešamos dokumentus un organizējam LLC reģistrāciju Delavēras štatā.',
  },
  {
    step: '03',
    icon: FileCheck,
    title: 'EIN numura iegūšana',
    desc: 'Pēc uzņēmuma reģistrācijas sagatavojam nepieciešamo pieteikumu un organizējam EIN numura saņemšanu ASV nodokļu administrācijā (IRS).',
  },
  {
    step: '04',
    icon: CreditCard,
    title: 'Bankas konta un Stripe pieslēgšanas process',
    desc: 'Sagatavojam nepieciešamos pieteikumus un dokumentāciju biznesa bankas konta atvēršanai un Stripe maksājumu pakalpojumu pieslēgšanai.',
  },
  {
    step: '05',
    icon: MessageSquare,
    title: 'Atbalsts uzņēmuma darbībai pēc reģistrācijas',
    desc: 'Kad uzņēmums reģistrēts un maksājumu infrastruktūra sagatavota, palīdzam ar praktiskiem skaidrojumiem par uzņēmuma ikdienas pārvaldību, pārskatu kārtību un līgumu sagatavošanu.',
  },
];

const TARGET_AUDIENCE = [
  {
    icon: ShoppingCart,
    title: 'E-komercijas uzņēmējiem',
    desc: 'Tiešsaistes veikalu īpašniekiem un digitālo preču pārdevējiem, kuri vēlas paplašināt savu darbību starptautiskajā tirgū un organizēt tiešsaistes maksājumu pieņemšanu.',
  },
  {
    icon: Laptop,
    title: 'Digitālo pakalpojumu un IT uzņēmumiem',
    desc: 'Programmatūras izstrādātājiem, digitālo produktu veidotājiem, tiešsaistes platformām un citu digitālo pakalpojumu sniedzējiem, kuri sadarbojas ar klientiem dažādās valstīs.',
  },
  {
    icon: Users,
    title: 'Individuāliem uzņēmējiem un biznesa partneriem',
    desc: 'Personām, kuras vēlas dibināt ASV LLC individuāli vai kopā ar partneriem, izveidojot uzņēmuma darbībai piemērotu juridisko struktūru.',
  },
  {
    icon: Globe2,
    title: 'Uzņēmumiem, kas plāno paplašināt darbību ārvalstīs',
    desc: 'Latvijas un citu Eiropas valstu uzņēmumiem, kuri vēlas attīstīt uzņēmējdarbību ASV, piesaistīt starptautiskus klientus vai paplašināt savu komerciālo darbību.',
  },
];

const US_FAQ_ITEMS: SEOFaqItem[] = [
  {
    question: 'Kāpēc uzņēmuma dibināšanai izvēlēties Delavēras štatu?',
    answer:
      'Delavēra ir viens no ASV pazīstamākajiem uzņēmējdarbības centriem, un tās tiesiskais regulējums piedāvā uzņēmumiem attīstītu komerctiesību vidi. LLC forma nodrošina elastīgu uzņēmuma pārvaldības struktūru, tādēļ tā var būt piemērota gan individuāliem uzņēmējiem, gan vairāku dalībnieku uzņēmumiem. Tomēr piemērotākais štats un uzņēmuma veids ir jāizvērtē, ņemot vērā konkrētā biznesa darbības modeli un nodokļu situāciju.',
  },
  {
    question: 'Vai ASV uzņēmumu iespējams dibināt Latvijas rezidentam?',
    answer:
      'Jā, ASV LLC dibināšanai parasti nav nepieciešams būt ASV pilsonim vai pastāvīgajam iedzīvotājam. Arī Latvijas rezidents var dibināt uzņēmumu Delavēras štatā. Tomēr jāņem vērā konkrētās reģistrācijas, identifikācijas, nodokļu un finanšu pakalpojumu sniedzēju prasības.',
  },
  {
    question: 'Cik ilgā laikā iespējams reģistrēt uzņēmumu ASV?',
    answer:
      'Uzņēmuma reģistrāciju var veikt aptuveni vienas nedēļas laikā no dokumentu iesniegšanas brīža. EIN numura saņemšana ir atkarīga no attiecīgās iestādes ASV noslodzes, bet parasti tas aizņem 4-6 nedēļas. Bankas konta atvēršana ilgst vidēji no 4-10 darba dienām.',
  },
  {
    question: 'Vai pēc uzņēmuma reģistrācijas ir iespējams atvērt bankas kontu un pieslēgt Stripe?',
    answer:
      'Jā, pēc uzņēmuma reģistrācijas iespējams pieteikties biznesa bankas kontam un Stripe pakalpojumam. Palīdzam sagatavot nepieciešamo dokumentāciju un organizēt pieteikšanās procesu. Tomēr bankas konta atvēršana un Stripe konta apstiprināšana ir atkarīga no attiecīgā pakalpojumu sniedzēja prasībām un individuālā izvērtējuma.',
  },
  {
    question: 'Vai uzņēmuma dibināšanas procesu iespējams nokārtot attālināti?',
    answer:
      'Jā! Uzņēmuma dibināšanas procesu ir iespējams organizēt attālināti. Sadarbība ar JustioPro notiek elektroniski, sagatavojot un saskaņojot nepieciešamos pieteikumus un dokumentus attālināti. Arī sākotnējo konsultāciju un turpmāko saziņu iespējams nodrošināt attālināti.',
  },
];

export default function UsCompanyLandingPage({
  onOpenPolicy,
}: UsCompanyLandingPageProps) {
  const servicesTrackRef = useRef<HTMLDivElement | null>(null);
  const processSectionRef = useRef<HTMLElement | null>(null);
  const milestoneRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeServiceIdx, setActiveServiceIdx] = useState<number>(0);
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState<number>(0);
  const [milestoneFillPct, setMilestoneFillPct] = useState<number>(20);

  useEffect(() => {
    const track = servicesTrackRef.current;
    if (!track) return;

    const handleScroll = () => {
      const children = Array.from(track.children) as HTMLElement[];
      if (!children.length) return;
      const trackLeft = track.scrollLeft;
      let closestIdx = 0;
      let minDist = Number.POSITIVE_INFINITY;
      children.forEach((child, idx) => {
        const dist = Math.abs(child.offsetLeft - track.offsetLeft - trackLeft);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });
      setActiveServiceIdx(closestIdx);
    };

    handleScroll();
    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleScrollEffects = () => {
      const procEl = processSectionRef.current;
      if (procEl) {
        const rect = procEl.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const raw = (vh * 0.72 - rect.top) / Math.max(1, rect.height - vh * 0.2);
        const clamped = Math.max(0, Math.min(1, raw));
        setMilestoneFillPct(Math.round(clamped * 100));
      }

      const focusLine = (window.innerHeight || 800) * 0.5;
      let closestIdx = 0;
      let minDist = Number.POSITIVE_INFINITY;
      milestoneRefs.current.forEach((node, idx) => {
        if (!node) return;
        const r = node.getBoundingClientRect();
        const dist = Math.abs(r.top + r.height / 2 - focusLine);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });
      setActiveMilestoneIdx(closestIdx);
    };

    handleScrollEffects();
    window.addEventListener('scroll', handleScrollEffects, { passive: true });
    window.addEventListener('resize', handleScrollEffects, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScrollEffects);
      window.removeEventListener('resize', handleScrollEffects);
    };
  }, []);

  const scrollToMilestone = (idx: number) => {
    const el = milestoneRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setActiveMilestoneIdx(idx);
    }
  };

  const scrollToServiceSlide = (index: number) => {
    const track = servicesTrackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(US_SERVICES_BENTO.length - 1, index));
    const target = track.children[clamped] as HTMLElement | undefined;
    if (target) {
      track.scrollTo({
        left: target.offsetLeft - track.offsetLeft,
        behavior: 'smooth',
      });
      setActiveServiceIdx(clamped);
    }
  };

  return (
    <LandingLayout
      navAnchors={NAV_ANCHORS}
      whatsappMessage={LANDING_WHATSAPP_MESSAGES.usCompany}
      serviceName="Uzņēmumu dibināšana ASV"
      onOpenPolicy={onOpenPolicy}
    >
      <LandingSEOHead
        title="Uzņēmumu dibināšana ASV | Delavēras LLC – JustioPro"
        description="Uzņēmumu dibināšana ASV Delavērā: LLC reģistrācija, EIN numura iegūšanas organizēšana, reģistrētais aģents, palīdzība bankas kontam un Stripe. JustioPro."
        keywords="Uzņēmumu dibināšana ASV, Uzņēmuma dibināšana ASV, Uzņēmuma reģistrācija ASV, LLC reģistrācija ASV, Delavēras LLC, Uzņēmuma reģistrācija Delavērā, ASV uzņēmuma dibināšana Latvijas rezidentam, EIN numura iegūšana, EIN numurs uzņēmumam, Reģistrētais aģents Delavērā, Uzņēmuma juridiskā adrese ASV, Biznesa bankas konta atvēršana ASV, Bankas konts ASV uzņēmumam, Stripe konta izveide uzņēmumam, Stripe pieslēgšana ASV uzņēmumam, LLC dibināšana ārvalstniekiem, Uzņēmuma dibināšana ASV attālināti, JustioPro"
        canonicalPath="/uznemumu-dibinasana-asv"
        serviceName="Uzņēmumu dibināšana ASV (Delavēras LLC)"
        serviceDescription="JustioPro uzņēmumu dibināšanas pakalpojumi ASV Delavēras štatā: LLC reģistrācija individuāliem dibinātājiem un partneriem, EIN numura iegūšanas procesa organizēšana, reģistrētā aģenta un juridiskās adreses pakalpojums, atbalsts biznesa bankas konta atvēršanā, Stripe pieslēgšanā un konsultācijas pēc reģistrācijas."
        ogImage="/Uznemejdarbiba%20ASV.webp"
        serviceTypes={[
          'Uzņēmumu dibināšana ASV',
          'Delavēras LLC reģistrācija',
          'EIN numura iegūšanas organizēšana',
          'Reģistrētais aģents Delavērā un adrese ASV',
          'Atbalsts biznesa bankas konta atvēršanā ASV',
          'Stripe biznesa konta izveide un pieslēgšana',
        ]}
        faqItems={US_FAQ_ITEMS}
      />

      {/* 1. HERO SECTION — Mobile First-Viewport Image / Desktop Exact Centered Masthead + 6:6 Stage */}
      <section className="jp-landing-hero-glow border-b border-[#C9A45C]/30 pt-4 pb-10 sm:pt-10 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-4 lg:block lg:space-y-8">
          {/* Top Centered Masthead on Desktop / Headings order-1 & Buttons order-3 on Mobile */}
          <div className="contents lg:block lg:mx-auto lg:max-w-4xl lg:text-center lg:space-y-4">
            <div className="order-1 text-center space-y-2 sm:space-y-3">
              <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs font-medium uppercase tracking-widest text-[#DFBE78]">
                <span>Uzņēmējdarbība ASV</span>
                <span aria-hidden="true">·</span>
                <span>Delavēras LLC</span>
                <span aria-hidden="true">·</span>
                <span>Bankas konts</span>
                <span aria-hidden="true">·</span>
                <span>Stripe</span>
              </div>

              <h1 className="jp-landing-display text-[26px] sm:text-4xl lg:text-[46px] font-semibold tracking-tight text-white leading-[1.1]">
                Uzņēmumu dibināšana ASV
              </h1>

              <h2 className="text-sm sm:text-xl font-medium text-[#DFBE78] tracking-tight leading-snug">
                No idejas līdz darbībai Delavēras štatā
              </h2>
            </div>

            <div className="order-3 lg:order-none flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 pt-1 lg:pt-2">
              <WhatsAppButton
                message={LANDING_WHATSAPP_MESSAGES.usCompany}
                serviceName="Uzņēmumu dibināšana ASV"
                placement="hero_primary"
                label="Konsultācija WhatsApp"
              />
              <ApplyFormButton />
              <a
                href="#process"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 px-2 py-2 text-xs sm:text-sm font-medium text-[#DFBE78] hover:underline sm:whitespace-nowrap shrink-0"
              >
                <span>Sadarbības process</span>
                <ArrowDown className="h-4 w-4 text-[#DFBE78]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Side-by-Side Stage on Desktop / Reordered cleanly on Mobile so image sits in first viewport */}
          <div className="contents lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center">
            {/* Left Image Container */}
            <div className="contents lg:flex lg:col-span-6 lg:flex-col lg:items-center lg:space-y-3">
              <div className="order-2 lg:order-none w-full max-w-[594px] mx-auto overflow-hidden rounded-2xl border border-[#C9A45C]/45 bg-[#121620] shadow-2xl">
                <div className="relative aspect-video w-full overflow-hidden bg-[#0E121A]">
                  <img
                    src="/Uznemejdarbiba%20ASV.webp"
                    alt="Uzņēmumu dibināšana ASV Delavēras štatā — LLC reģistrācija, EIN numurs, bankas konts un Stripe JustioPro"
                    referrerPolicy="no-referrer"
                    width={1672}
                    height={941}
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              {/* Direct Contact Quick Strip Centered under Image */}
              <div className="order-4 lg:order-none w-full flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 text-center text-xs sm:text-sm text-slate-300">
                <a
                  href="tel:+37126841758"
                  className="inline-flex items-center justify-center gap-2 hover:text-[#DFBE78] transition-colors jp-landing-numerals"
                >
                  <Phone className="h-4 w-4 text-[#DFBE78] shrink-0" aria-hidden="true" />
                  <span>+371 26 841 758</span>
                </a>
                <a
                  href="mailto:info@justiopro.lv"
                  className="inline-flex items-center justify-center gap-2 hover:text-[#DFBE78] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#DFBE78] shrink-0" aria-hidden="true" />
                  <span>info@justiopro.lv</span>
                </a>
              </div>
            </div>

            {/* Right Proposition Summary + 2x3 Deliverables Grid */}
            <div className="order-5 lg:order-none lg:col-span-6 space-y-4">
              <p className="text-sm font-light leading-relaxed text-slate-200">
                Nodrošinām Delavēras LLC dibināšanai un sākotnējai darbības uzsākšanai nepieciešamo dokumentu sagatavošanu un procesu organizēšanu — neatkarīgi no tā, vai dibināt uzņēmumu individuāli vai ar partneriem.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {HERO_DELIVERABLE_SUMMARY.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#141822]/90 px-3 py-2.5"
                    >
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#C9A45C]/45 bg-[#C9A45C]/12 text-[#DFBE78] shrink-0 mt-0.5">
                        <ItemIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[13px] sm:text-xs font-semibold text-white leading-snug">
                          {item.label}
                        </div>
                        <div className="text-xs font-light text-slate-300 leading-snug">
                          {item.note}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PAR PAKALPOJUMU — Editorial Split Prose Layout (Obsidian Canvas) */}
      <section id="apraksts" className="jp-landing-canvas-obsidian scroll-mt-20 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
              Par pakalpojumu
            </div>
            <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
              Viss nepieciešamais, lai uzsāktu uzņēmējdarbību ASV
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 border-t border-white/10 pt-8">
            <div className="lg:col-span-6 space-y-4 text-sm sm:text-base font-light leading-relaxed text-slate-200">
              <p>
                Uzņēmuma dibināšana ASV var pavērt jaunas iespējas starptautiskai uzņēmējdarbībai, darbam ar ārvalstu klientiem un maksājumu pieņemšanai globālajā tirgū. Lai šo procesu īstenotu pārdomāti, svarīgi jau sākumā izvēlēties piemērotu uzņēmuma struktūru un savlaicīgi sagatavot nepieciešamos dokumentus.
              </p>
              <p>
                Pirms sadarbības uzsākšanas izvērtējam Jūsu ieceri, dibinātāju struktūru un darbības modeli, lai noteiktu nepieciešamos soļus un sagatavotu atbilstošu dokumentāciju.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4 text-sm sm:text-base font-light leading-relaxed text-slate-300 flex flex-col justify-between">
              <p>
                Mūsu mērķis ir padarīt uzņēmuma dibināšanas procesu saprotamu, pārskatāmu un ērtu — no sākotnējās ieceres līdz galveno reģistrācijas un norēķinu jautājumu sakārtošanai.
              </p>

              <div className="pt-5 border-t border-white/10">
                <Link
                  to="/juridiskie-pakalpojumi-uznemumiem"
                  className="jp-landing-secondary-btn inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs sm:text-sm font-semibold text-[#DFBE78]"
                >
                  <span>Skatīt arī juridiskos pakalpojumus uzņēmumiem</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#DFBE78]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. KĀPĒC IZVĒLĒTIES JUSTIOPRO? — Parallax Monochrome US Architecture Backdrop + 5-Row Editorial Ledger */}
      <section
        id="kapec-justiopro"
        className="relative overflow-hidden jp-landing-canvas-obsidian scroll-mt-20 border-y border-white/10 py-14 sm:py-20"
      >
        <img
          src={usCorporateMonochromeBackdrop}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center grayscale contrast-110 opacity-[0.34]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E1117]/82 via-[#0E1117]/65 to-[#0E1117]/86"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 lg:items-start">
            {/* Left Intro + Multi-Channel CTA Panel */}
            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
              <div className="space-y-2.5">
                <div className="text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
                  Kāpēc izvēlēties JustioPro?
                </div>
                <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
                  Pārdomāts un organizēts process uzņēmējdarbības uzsākšanai ASV
                </h2>
              </div>

              <div className="jp-landing-card-graphite rounded-2xl bg-[#212734]/92 backdrop-blur-xs p-5 sm:p-6 space-y-4 text-center">
                <p className="text-xs sm:text-sm font-light text-slate-200 leading-relaxed">
                  Attālināts juridiskais un procesuālais atbalsts ASV Delavēras uzņēmuma reģistrācijai latviešu, krievu vai angļu valodā.
                </p>
                <div className="flex flex-col items-stretch space-y-2.5">
                  <WhatsAppButton
                    message={LANDING_WHATSAPP_MESSAGES.usCompany}
                    serviceName="Uzņēmumu dibināšana ASV"
                    placement="why_justiopro_card"
                    label="Uzzināt WhatsApp"
                    className="w-full justify-center"
                  />
                  <ApplyFormButton className="w-full justify-center" />
                  <div className="w-full flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-xs text-slate-300 pt-1">
                    <a
                      href="tel:+37126841758"
                      className="inline-flex items-center justify-center gap-1.5 hover:text-[#DFBE78] transition-colors jp-landing-numerals"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#DFBE78] shrink-0" aria-hidden="true" />
                      <span>+371 26 841 758</span>
                    </a>
                    <a
                      href="mailto:info@justiopro.lv"
                      className="inline-flex items-center justify-center gap-1.5 hover:text-[#DFBE78] transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#DFBE78] shrink-0" aria-hidden="true" />
                      <span>info@justiopro.lv</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: 5 Hairline-Divided Value Rows */}
            <div className="lg:col-span-7 jp-landing-card-obsidian rounded-2xl bg-[#151A24]/92 backdrop-blur-xs p-6 sm:p-8">
              <ul className="divide-y divide-white/10">
                {WHY_JUSTIOPRO_US.map((item) => (
                  <li key={item.num} className="py-5 first:pt-1 last:pb-1 flex items-start gap-4">
                    <span className="jp-landing-display jp-landing-numerals text-base font-semibold text-[#DFBE78] pt-0.5 shrink-0">
                      {item.num}
                    </span>
                    <div className="text-sm sm:text-base font-light leading-relaxed text-slate-200">
                      <strong className="font-semibold text-white">{item.title}</strong> – {item.desc}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PIEDĀVĀTIE PAKALPOJUMI — Interactive Horizontal Snap-Scroll Track (Desktop & Mobile) */}
      <section id="pakalpojumi" className="jp-landing-canvas-graphite scroll-mt-20 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
                Piedāvātie pakalpojumi
              </div>
              <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
                Uzņēmuma dibināšana un atbalsts biznesa uzsākšanai ASV
              </h2>
            </div>
            <WhatsAppButton
              message={LANDING_WHATSAPP_MESSAGES.usCompany}
              serviceName="Uzņēmumu dibināšana ASV"
              placement="services_header"
              label="Pieteikties konsultācijai"
              variant="secondary"
            />
          </div>

          {/* Horizontal Controls Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <span className="jp-landing-display jp-landing-numerals text-sm font-semibold text-[#DFBE78]">
                {String(activeServiceIdx + 1).padStart(2, '0')} / {String(US_SERVICES_BENTO.length).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Izvēlēties pakalpojuma posmu">
                {US_SERVICES_BENTO.map((service, idx) => (
                  <button
                    key={service.num}
                    type="button"
                    role="tab"
                    aria-selected={activeServiceIdx === idx}
                    aria-label={`Posms ${service.num}`}
                    onClick={() => scrollToServiceSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      activeServiceIdx === idx
                        ? 'w-7 bg-[#DFBE78]'
                        : 'w-2 bg-white/25 hover:bg-white/45'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Iepriekšējais posms"
                disabled={activeServiceIdx === 0}
                onClick={() => scrollToServiceSlide(activeServiceIdx - 1)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A45C]/45 bg-[#151A24] text-[#DFBE78] transition-colors hover:border-[#DFBE78] hover:bg-[#C9A45C]/15 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Nākamais posms"
                disabled={activeServiceIdx === US_SERVICES_BENTO.length - 1}
                onClick={() => scrollToServiceSlide(activeServiceIdx + 1)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A45C]/45 bg-[#151A24] text-[#DFBE78] transition-colors hover:border-[#DFBE78] hover:bg-[#C9A45C]/15 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Swipeable Horizontal Snap-Scroll Rail */}
          <div
            ref={servicesTrackRef}
            className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-3 jp-landing-no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 scroll-px-4 sm:scroll-px-0"
          >
            {US_SERVICES_BENTO.map((service, idx) => {
              const IconComponent = service.icon;
              const isSelected = activeServiceIdx === idx;
              return (
                <article
                  key={service.num}
                  onClick={() => scrollToServiceSlide(idx)}
                  className={`w-[84vw] max-w-[440px] sm:w-[400px] lg:w-[440px] shrink-0 snap-start jp-landing-card-obsidian rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-4 transition-all duration-300 ${
                    isSelected ? 'border-[#C9A45C]/75' : 'border-white/12'
                  }`}
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="jp-landing-numerals text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
                        Posms {service.num}
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C9A45C]/45 bg-[#C9A45C]/12 text-[#DFBE78] shrink-0">
                        <IconComponent className="h-4.5 w-4.5" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-sm font-light leading-relaxed text-slate-300">
                      {service.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="text-xs font-light text-slate-400 text-center sm:text-left">
            Pārvelciet sānis vai izmantojiet bultiņas, lai secīgi apskatītu visus sešus uzņēmuma dibināšanas posmus.
          </p>
        </div>
      </section>

      {/* 5. SADARBĪBAS PROCESS — Calm Synced Step-Jump Rail + Smooth Scroll-Filled Vertical Gold Line */}
      <section
        id="process"
        ref={processSectionRef}
        className="jp-landing-canvas-obsidian scroll-mt-20 border-t border-white/10 py-14 sm:py-20 overflow-x-clip"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Intro (4 cols) */}
            <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
                Sadarbības process
              </div>
              <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
                Kā notiek uzņēmuma dibināšana ASV?
              </h2>
              <p className="text-sm font-light leading-relaxed text-slate-300">
                Sadarbība tiek organizēta secīgi, ņemot vērā Jūsu biznesa ieceri un konkrētās situācijas vajadzības.
              </p>

              {/* Desktop Synced Vertical Milestone Jump List */}
              <div className="hidden lg:flex flex-col gap-1.5 pt-1">
                {US_PROCESS_STEPS.map((m, idx) => {
                  const isActive = idx === activeMilestoneIdx;
                  return (
                    <button
                      key={m.step}
                      type="button"
                      onClick={() => scrollToMilestone(idx)}
                      className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs transition-all cursor-pointer border ${
                        isActive
                          ? 'bg-[#C9A45C]/15 border-[#C9A45C]/60 text-white'
                          : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                      }`}
                    >
                      <span className={`jp-landing-numerals font-semibold ${isActive ? 'text-[#DFBE78]' : 'text-slate-500'}`}>
                        {m.step}
                      </span>
                      <span className="truncate">{m.title}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2">
                <WhatsAppButton
                  message={LANDING_WHATSAPP_MESSAGES.usCompany}
                  serviceName="Uzņēmumu dibināšana ASV"
                  placement="process_sidebar"
                  label="Pieteikties konsultācijai WhatsApp"
                />
              </div>
            </div>

            {/* Right Connected Vertical Milestone Rail (8 cols) */}
            <div className="lg:col-span-8 relative">
              {/* Mobile Sticky Horizontal Step-Jump Bar */}
              <div className="lg:hidden sticky top-[52px] sm:top-[72px] z-20 -mx-4 px-4 mb-5">
                <div className="flex items-center gap-1.5 overflow-x-auto jp-landing-no-scrollbar rounded-xl border border-[#C9A45C]/35 bg-[#12161E]/94 backdrop-blur-md p-1.5 shadow-lg">
                  {US_PROCESS_STEPS.map((m, idx) => {
                    const isActive = idx === activeMilestoneIdx;
                    return (
                      <button
                        key={m.step}
                        type="button"
                        onClick={() => scrollToMilestone(idx)}
                        className={`jp-landing-numerals flex-1 min-w-[54px] shrink-0 rounded-lg px-2 py-1.5 text-center text-xs font-semibold transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#DFBE78] text-[#10141C]'
                            : 'text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        {m.step}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Vertical Rail Track + Smooth Scroll-Filled Gold Line (Desktop & Mobile) */}
              <div
                aria-hidden="true"
                className="absolute left-4 sm:left-5 top-6 bottom-6 w-[2px] bg-white/15 rounded-full overflow-hidden"
              >
                <div
                  style={{ height: `${milestoneFillPct}%` }}
                  className="w-full bg-gradient-to-b from-[#C9A45C] via-[#DFBE78] to-[#F0D696] transition-all duration-150 ease-out will-change-[height]"
                />
              </div>
              <div className="space-y-4">
                {US_PROCESS_STEPS.map((milestone, idx) => {
                  const StepIcon = milestone.icon;
                  const isPassed = idx <= activeMilestoneIdx;
                  const isActive = idx === activeMilestoneIdx;
                  return (
                    <div
                      key={milestone.step}
                      ref={(el) => {
                        milestoneRefs.current[idx] = el;
                      }}
                      className="relative pl-11 sm:pl-14"
                    >
                      {/* Step Node on Rail */}
                      <div
                        aria-hidden="true"
                        className={`flex absolute left-0 top-5 h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 transition-colors duration-300 shadow-md ${
                          isPassed
                            ? 'border-[#DFBE78] bg-[#1C212C] text-[#DFBE78]'
                            : 'border-white/20 bg-[#141820] text-slate-400'
                        } ${isActive ? 'ring-4 ring-[#C9A45C]/20' : ''}`}
                      >
                        <StepIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                      </div>

                      <div
                        className={`jp-landing-card-graphite rounded-2xl p-5 sm:p-6 space-y-2 transition-[border-color,opacity,box-shadow] duration-300 ${
                          isActive
                            ? 'border-[#DFBE78] opacity-100 shadow-lg shadow-[#C9A45C]/12'
                            : isPassed
                              ? 'border-[#C9A45C]/50 opacity-95'
                              : 'border-white/12 opacity-80'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="jp-landing-numerals text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
                            Solis {milestone.step}
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-semibold text-white leading-snug">
                          {milestone.title}
                        </h3>
                        <p className="text-sm font-light leading-relaxed text-slate-300">
                          {milestone.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TARGET AUDIENCE & FACTUAL DISCLOSURE MATRIX (Gunmetal Grey Canvas) */}
      <section id="kam-paredzets" className="jp-landing-canvas-graphite scroll-mt-20 border-t border-white/10 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
              Kam mūsu pakalpojumi ir piemēroti?
            </div>
            <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
              Uzņēmējdarbības uzsākšanai un attīstībai starptautiskajā tirgū
            </h2>
          </div>

          {/* 2x2 Hairline-Joined Architectural Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#C9A45C]/25 rounded-2xl overflow-hidden border border-[#C9A45C]/30 shadow-lg">
            {TARGET_AUDIENCE.map((item) => {
              const AudienceIcon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#161B25] p-6 sm:p-8 flex items-start gap-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C9A45C]/45 bg-[#C9A45C]/12 text-[#DFBE78] shrink-0 mt-0.5">
                    <AudienceIcon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base sm:text-lg font-semibold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm font-light leading-relaxed text-slate-300">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Understated Legal & Procedural Accuracy Notice */}
          <div className="jp-landing-card-obsidian rounded-2xl border border-[#C9A45C]/35 p-6 sm:p-7 space-y-3">
            <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
              <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Būtiski nosacījumi un juridiskā skaidrība</span>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm font-light leading-relaxed text-slate-300">
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#DFBE78] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  LLC reģistrācija un EIN numura piešķiršana ir atsevišķi procesi — EIN netiek izsniegts automātiski.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#DFBE78] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Bankas konta un Stripe apstiprināšana vienmēr ir atkarīga no pakalpojumu sniedzēja izvērtējuma.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#DFBE78] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  ASV LLC automātiski neatbrīvo īpašniekus no nodokļu saistībām Latvijā vai citās valstīs.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 7. BIEŽĀK UZDOTIE JAUTĀJUMI — Two-Column Editorial Split (All Q&A Visible in HTML DOM) */}
      <section id="buj" className="jp-landing-canvas-obsidian scroll-mt-20 border-t border-white/10 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Sticky Header + Quick Contact (4 cols) */}
            <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
                <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Jautājumi un atbildes</span>
              </div>
              <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
                Biežāk uzdotie jautājumi
              </h2>
              <p className="text-sm font-light leading-relaxed text-slate-300">
                Praktiski skaidrojumi par Delavēras štatu, Latvijas rezidentu iespējām, izpildes termiņiem, bankas kontu un attālināto sadarbību.
              </p>
              <div className="rounded-xl border border-white/10 bg-[#1B202B] px-4 py-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-xs text-slate-300">
                <a
                  href="tel:+37126841758"
                  className="inline-flex items-center justify-center gap-2 hover:text-[#DFBE78] transition-colors jp-landing-numerals"
                >
                  <Phone className="h-3.5 w-3.5 text-[#DFBE78] shrink-0" aria-hidden="true" />
                  <span>+371 26 841 758</span>
                </a>
                <a
                  href="mailto:info@justiopro.lv"
                  className="inline-flex items-center justify-center gap-2 hover:text-[#DFBE78] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-[#DFBE78] shrink-0" aria-hidden="true" />
                  <span>info@justiopro.lv</span>
                </a>
              </div>
            </div>

            {/* Right Hairline Q&A Editorial List (8 cols) */}
            <div className="lg:col-span-8 divide-y divide-white/10 rounded-2xl border border-white/12 bg-[#1B202B] px-6 sm:px-8">
              {US_FAQ_ITEMS.map((faq) => (
                <article key={faq.question} className="py-6 space-y-2.5">
                  <h3 className="text-base sm:text-lg font-semibold text-[#DFBE78] leading-snug">
                    {faq.question}
                  </h3>
                  <p className="text-sm font-light leading-relaxed text-slate-200">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. CLOSING CTA + MULTI-CHANNEL CONTACTS + RELEVANT INTERNAL LINKS (NO link to /buj) */}
      <section className="jp-landing-closing-obsidian border-t border-[#C9A45C]/30 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#DFBE78]">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Pilns juridiskais atbalsts uzņēmējiem</span>
          </div>

          <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
            Uzsāciet uzņēmējdarbību ASV ar pārdomātu pirmo soli!
          </h2>

          <p className="text-sm sm:text-base font-light text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Sazinieties ar JustioPro — pārrunāsim Jūsu biznesa ieceri, dibināšanas procesu un nepieciešamos pirmos soļus uzņēmējdarbībai ASV.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5 pt-2">
            <WhatsAppButton
              message={LANDING_WHATSAPP_MESSAGES.usCompany}
              serviceName="Uzņēmumu dibināšana ASV"
              placement="closing_cta"
              label="Sazināties WhatsApp"
            />
            <ApplyFormButton />
            <a
              href="tel:+37126841758"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-3 py-2 text-xs sm:text-sm font-medium text-slate-200 hover:text-[#DFBE78] transition-colors sm:whitespace-nowrap shrink-0 jp-landing-numerals"
            >
              <Phone className="h-4 w-4 text-[#DFBE78]" aria-hidden="true" />
              <span>+371 26 841 758</span>
            </a>
            <a
              href="mailto:info@justiopro.lv"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-3 py-2 text-xs sm:text-sm font-medium text-slate-200 hover:text-[#DFBE78] transition-colors sm:whitespace-nowrap shrink-0"
            >
              <Mail className="h-4 w-4 text-[#DFBE78]" aria-hidden="true" />
              <span>info@justiopro.lv</span>
            </a>
          </div>

          {/* Relevant Internal Navigation Buttons (Strictly verified existing routes; NO link to /buj) */}
          <nav
            aria-label="Saistītās JustioPro lapas"
            className="pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-3 text-xs"
          >
            <Link
              to="/juridiskie-pakalpojumi-uznemumiem"
              className="jp-landing-secondary-btn inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 font-medium"
            >
              <span>Juridiskie pakalpojumi uzņēmumiem</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DFBE78]" aria-hidden="true" />
            </Link>
            <Link
              to="/paradu-piedzina"
              className="jp-landing-secondary-btn inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 font-medium"
            >
              <span>Parādu piedziņa</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DFBE78]" aria-hidden="true" />
            </Link>
            <Link
              to="/darbibas-jomas"
              className="jp-landing-secondary-btn inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 font-medium"
            >
              <span>Līgumtiesības un visas darbības jomas</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DFBE78]" aria-hidden="true" />
            </Link>
            <Link
              to="/kontakti"
              className="jp-landing-secondary-btn inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 font-medium"
            >
              <span>Kontaktinformācija</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DFBE78]" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </section>
    </LandingLayout>
  );
}
