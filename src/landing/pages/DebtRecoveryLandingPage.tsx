import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Scale,
  ShieldCheck,
  Building2,
  UserCheck,
  Check,
  ArrowDown,
  FileWarning,
  Handshake,
  FileCheck2,
  Gavel,
  Coins,
  Globe2,
  Award,
  Clock,
  AlertCircle,
  ClipboardCheck,
  FileSearch,
  Send,
  Briefcase,
  ArrowUpRight,
  HelpCircle,
  Plus,
} from 'lucide-react';
import { PolicyModalType } from '../../types';
import { LANDING_WHATSAPP_MESSAGES } from '../config/whatsapp';
import LandingLayout, { LandingNavAnchor } from '../components/LandingLayout';
import LandingSEOHead, { SEOFaqItem, SEOServiceOffer } from '../components/LandingSEOHead';
import WhatsAppButton from '../components/WhatsAppButton';
import ApplyFormButton from '../components/ApplyFormButton';
import legalMonochromeBackdrop from '../../assets/images/legal_monochrome_scene_clear_1797679569358.jpg';

interface DebtRecoveryLandingPageProps {
  onOpenPolicy: (type: PolicyModalType) => void;
}

const NAV_ANCHORS: LandingNavAnchor[] = [
  { id: 'apraksts', label: 'Pakalpojums' },
  { id: 'fikseta-maksa', label: 'Fiksēta maksa' },
  { id: 'cenas', label: 'Cenas' },
  { id: 'process', label: 'Process' },
];

const FIXED_FEE_INCLUDED = [
  'Iesniegto dokumentu un prasījuma sākotnējā juridiskā izvērtēšana.',
  'Parāda summas un prasījuma pamatojuma pārbaude.',
  'Juridiski pamatotas pretenzijas vai maksājuma pieprasījuma sagatavošana.',
  'Viena oficiāla paziņojuma nosūtīšana parādniekam.',
  'Viena turpmākās komunikācijas kārta ar parādnieku.',
  'Vienošanās par parāda atmaksas grafiku sagatavošana, ja parādnieks piekrīt vienoties un šāds darbs ietilpst saskaņotajā pakalpojuma apjomā.',
];

const CORE_CAPABILITIES = [
  {
    num: '01',
    icon: FileWarning,
    stackOffset: 'top-[76px]',
    title: 'Pirmstiesas parādu piedziņa un maksājuma pieprasījumi',
    desc: 'Sagatavojam juridiski pamatotas pretenzijas, brīdinājumus un maksājuma pieprasījumus, kā arī parāda aprēķinus, norādot prasījuma pamatojumu, apmēru un saistību izpildes termiņu.',
  },
  {
    num: '02',
    icon: FileCheck2,
    stackOffset: 'top-[86px]',
    title: 'Saistību piespiedu izpilde brīdinājuma kārtībā',
    desc: 'Izvērtējam šīs procedūras piemērošanas iespējas un sagatavojam nepieciešamos pieteikumus tiesai dokumentāri pamatotu un likumā noteiktajiem kritērijiem atbilstošu naudas prasījumu piedziņai. Procedūru var piemērot prasījumiem, kuru parāda summa nepārsniedz 15 000 EUR, ja izpildīti arī pārējie Civilprocesa likuma nosacījumi.',
  },
  {
    num: '03',
    icon: ClipboardCheck,
    stackOffset: 'top-[96px]',
    title: 'Prasības pieteikumi vienkāršotajā procedūrā',
    desc: 'Sagatavojam prasības pieteikumus naudas piedziņai vienkāršotajā procedūrā, ja galvenā parāda summa prasības iesniegšanas dienā nepārsniedz 3 000 EUR un ir izpildīti likumā noteiktie priekšnoteikumi.',
  },
  {
    num: '04',
    icon: Gavel,
    stackOffset: 'top-[106px]',
    title: 'Prasības pieteikumi vispārējā tiesvedības kārtībā',
    desc: 'Sagatavojam prasības pieteikumus, paskaidrojumus, apelācijas un kasācijas sūdzības, kā arī pārstāvam klienta intereses tiesās un šķīrējtiesās parādu un zaudējumu piedziņas lietās.',
  },
  {
    num: '05',
    icon: Handshake,
    stackOffset: 'top-[116px]',
    title: 'Vienošanās par parāda atmaksu un izlīgumi',
    desc: 'Sniedzam juridisko palīdzību pārrunās ar parādnieku, sagatavojam vienošanās par parāda atmaksas grafiku un izlīgumus pirmstiesas un tiesvedības stadijā.',
  },
  {
    num: '06',
    icon: Globe2,
    stackOffset: 'top-[126px]',
    title: 'Spriedumu izpilde un sadarbība ar zvērinātiem tiesu izpildītājiem',
    desc: 'Sniedzam juridisko palīdzību izpildu dokumentu sagatavošanā un piedziņas procesa organizēšanā sadarbībā ar zvērinātiem tiesu izpildītājiem. Pārrobežu prasījumos izvērtējam Eiropas maksājuma rīkojuma un Eiropas kontu apķīlāšanas rīkojuma piemērošanas iespējas.',
  },
];

const PRICING_TIERS = [
  {
    tier: 'Vienkāršs prasījums līdz 500 EUR',
    price: '79 EUR',
    extra: '',
  },
  {
    tier: 'Prasījums no 501 līdz 1 500 EUR',
    price: '79 EUR + 10%',
    extra: 'no summas, kas pārsniedz 500 EUR.',
  },
  {
    tier: 'Prasījums no 1 501 līdz 5 000 EUR',
    price: '179 EUR + 10%',
    extra: 'no summas, kas pārsniedz 1 500 EUR.',
  },
  {
    tier: 'Prasījums no 5 001 līdz 15 000 EUR',
    price: '529 EUR + 10%',
    extra: 'no summas, kas pārsniedz 5 000 EUR.',
  },
];

const PROCESS_STEPS = [
  {
    step: '1.',
    icon: FileSearch,
    title: 'Parāda un dokumentu izvērtēšana',
    desc: 'Iepazīstamies ar Jūsu situāciju un izvērtējam līgumus, rēķinus, pavadzīmes, parādzīmes un savstarpējo saraksti. Nosakām prasījuma tiesisko pamatojumu un iespējamos parāda atgūšanas risinājumus.',
  },
  {
    step: '2.',
    icon: Send,
    title: 'Pirmstiesas brīdinājums un pārrunas',
    desc: 'Sagatavojam juridiski korektu brīdinājumu vai maksājuma pieprasījumu un, ja nepieciešams, sniedzam juridisko palīdzību pārrunās ar parādnieku, lai panāktu parāda atmaksu vai vienošanos par maksājumu grafiku.',
  },
  {
    step: '3.',
    icon: Scale,
    title: 'Tiesvedība vai cita tiesiskā piedziņas procedūra',
    desc: 'Ja parādnieks labprātīgi neizpilda saistības, izvērtējam piemērotāko tiesisko procedūru un sagatavojam nepieciešamos dokumentus – pieteikumu saistību piespiedu izpildei brīdinājuma kārtībā, prasības pieteikumu vienkāršotajā procedūrā vai prasības pieteikumu vispārējā tiesvedības kārtībā.',
  },
  {
    step: '4.',
    icon: Briefcase,
    title: 'Sprieduma izpilde un sadarbība ar tiesu izpildītāju',
    desc: 'Ja par labu kreditoram tiek pieņemts izpildei nododams nolēmums, palīdzam sagatavot un iesniegt izpildu dokumentus zvērinātam tiesu izpildītājam un sniedzam juridisko palīdzību turpmākajā izpildes procesā.',
  },
];

const WHY_JUSTIOPRO_DEBT = [
  {
    num: '1.',
    title: 'Individuāls situācijas un risku izvērtējums',
    desc: 'Izvērtējam prasījuma pamatojumu, pierādījumus un lietas apstākļus.',
  },
  {
    num: '2.',
    title: '20 gadu praktiskā pieredze',
    desc: 'Pieredze no pirmstiesas pārrunām līdz tiesvedībai un spriedumu izpildei.',
  },
  {
    num: '3.',
    title: 'Skaidras un paredzamas izmaksas',
    desc: 'Izmaksas saskaņojam iepriekš; neapstrīdētiem prasījumiem – fiksēta maksa.',
  },
  {
    num: '4.',
    title: 'Juridiskā palīdzība visā piedziņas procesā',
    desc: 'Sagatavojam dokumentus, pārstāvam tiesā un sadarbojamies ar tiesu izpildītājiem.',
  },
];

const SEO_OFFERS: SEOServiceOffer[] = [
  {
    name: 'Vienkāršs prasījums līdz 500 EUR',
    description: 'Pakalpojuma maksa: 79 EUR.',
    price: '79',
    priceCurrency: 'EUR',
  },
  {
    name: 'Prasījums no 501 līdz 1 500 EUR',
    description: 'Pakalpojuma maksa: 79 EUR + 10% no summas, kas pārsniedz 500 EUR.',
    price: '79',
    priceCurrency: 'EUR',
  },
  {
    name: 'Prasījums no 1 501 līdz 5 000 EUR',
    description: 'Pakalpojuma maksa: 179 EUR + 10% no summas, kas pārsniedz 1 500 EUR.',
    price: '179',
    priceCurrency: 'EUR',
  },
  {
    name: 'Prasījums no 5 001 līdz 15 000 EUR',
    description: 'Pakalpojuma maksa: 529 EUR + 10% no summas, kas pārsniedz 5 000 EUR.',
    price: '529',
    priceCurrency: 'EUR',
  },
];

const DEBT_BUJ_ITEMS: SEOFaqItem[] = [
  {
    question: '1. Kādi dokumenti nepieciešami, lai uzsāktu parāda piedziņu?',
    answer:
      'Parasti nepieciešams līgums vai cita vienošanās, rēķini, pavadzīmes, maksājumu apliecinoši dokumenti un savstarpējā sarakste ar parādnieku. Nepieciešamo dokumentu apjoms ir atkarīgs no konkrētās situācijas. Ja neesat pārliecināts, kādi dokumenti Jums ir nepieciešami, palīdzēsim to noskaidrot.',
  },
  {
    question: '2. Cik ilgā laikā iespējams atgūt parādu?',
    answer:
      'Parāda atgūšanas termiņš ir atkarīgs no parādnieka rīcības, prasījuma sarežģītības un izvēlētās piedziņas procedūras. Ja parādnieks sadarbojas un piekrīt samaksāt, jautājumu var atrisināt salīdzinoši ātri. Tiesvedības un sprieduma izpildes process var prasīt ilgāku laiku.',
  },
  {
    question: '3. Ko darīt, ja parādnieks nepiekrīt parāda summai vai atsakās atzīt parādu?',
    answer:
      'Šādā gadījumā nepieciešams izvērtēt parādnieka iebildumus, prasījuma tiesisko pamatojumu un pieejamos pierādījumus. Atkarībā no situācijas var būt nepieciešama papildu juridiskā analīze un prasījuma aizstāvēšana tiesā.',
  },
  {
    question: '4. Vai iespējams piedzīt parādu, ja parādnieks atrodas ārvalstīs?',
    answer:
      'Jā, noteiktos gadījumos parāda piedziņu iespējams organizēt arī pārrobežu kārtībā. Eiropas Savienības ietvaros var būt piemērojamas tādas procedūras kā Eiropas maksājuma rīkojums. Izvērtējam konkrētās situācijas apstākļus un piemērotākos tiesiskos risinājumus.',
  },
  {
    question: '5. Vai parādu iespējams piedzīt, ja nav noslēgts rakstisks līgums?',
    answer:
      'Jā, atsevišķos gadījumos parādu iespējams atgūt arī tad, ja starp pusēm nav noslēgts rakstisks līgums. Saistību esamību un tās saturu var palīdzēt pierādīt arī rēķini, bankas maksājumi, e-pasta sarakste, īsziņas, preču vai pakalpojumu nodošanas dokumenti un citi pierādījumi. Katrs gadījums ir individuāli izvērtējams, ņemot vērā saistību rašanās apstākļus un pieejamos pierādījumus.',
  },
];

const SEO_FAQ_ITEMS: SEOFaqItem[] = [
  ...DEBT_BUJ_ITEMS,
  {
    question: 'Ko šajā gadījumā saprotam ar neapstrīdētu prasījumu?',
    answer:
      'Tas ir naudas prasījums, kuram ir dokumentāri pierādāms tiesiskais pamats un kura izpildes termiņš ir iestājies, bet parādnieks nav izteicis konkrētus iebildumus pret parāda esamību, pamatojumu vai apmēru. Piemēram, neapmaksāts rēķins par piegādātām precēm vai sniegtajiem pakalpojumiem, neatmaksāts aizdevums vai kavēta īres maksa, ja attiecīgās saistības ir pienācīgi dokumentētas.',
  },
  {
    question: 'Kad fiksētās maksas pakalpojums nav piemērojams?',
    answer:
      'Šis piedāvājums nav paredzēts gadījumiem, kuros nepieciešama padziļināta strīda izskatīšana vai individuāla tiesvedības stratēģija. Piemēram, ja parādnieks apstrīd saistību esamību vai rēķina summu, norāda uz preču vai pakalpojumu trūkumiem, apgalvo, ka saistības nav izpildītas, vai pastāv pretprasījumi un savstarpēji ieskaita prasījumi.',
  },
  {
    question: 'Cik maksā parādu piedziņas pakalpojumi?',
    answer:
      'Neapstrīdētiem naudas prasījumiem piedāvājam skaidru pirmstiesas piedziņas izcenojumu: līdz 500 EUR – 79 EUR; no 501 līdz 1 500 EUR – 79 EUR + 10% no summas, kas pārsniedz 500 EUR; no 1 501 līdz 5 000 EUR – 179 EUR + 10% no summas, kas pārsniedz 1 500 EUR; no 5 001 līdz 15 000 EUR – 529 EUR + 10% no summas, kas pārsniedz 5 000 EUR. Ja prasījums ir apstrīdēts vai nepieciešama tiesvedība, izmaksas nosakām individuāli.',
  },
  {
    question: 'Kā notiek bezmaksas sākotnējā konsultācija?',
    answer:
      'Bezmaksas konsultācija ilgst līdz 15 minūtēm un ir paredzēta sākotnējai situācijas noskaidrošanai, iespējamo parāda atgūšanas risinājumu pārrunāšanai un informēšanai par turpmākajiem soļiem un pakalpojuma izmaksām. Tā neietver dokumentu detalizētu juridisko analīzi, juridiskā atzinuma sagatavošanu vai individuālas piedziņas stratēģijas izstrādi.',
  },
];

export default function DebtRecoveryLandingPage({
  onOpenPolicy,
}: DebtRecoveryLandingPageProps) {
  const processSectionRef = useRef<HTMLElement | null>(null);
  const processStepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pricingTrackRef = useRef<HTMLDivElement | null>(null);
  const [processFocusIdx, setProcessFocusIdx] = useState<number>(0);
  const [processProgress, setProcessProgress] = useState<number>(25);
  const [activePricingIdx, setActivePricingIdx] = useState<number>(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = processSectionRef.current;
      if (section) {
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const rawProgress = (vh * 0.72 - rect.top) / Math.max(1, rect.height - vh * 0.18);
        const clamped = Math.max(0, Math.min(1, rawProgress));
        setProcessProgress(Math.round(clamped * 100));
      }

      const targetCenter = (window.innerHeight || 800) * 0.52;
      let closestIdx = 0;
      let minDist = Number.POSITIVE_INFINITY;
      processStepRefs.current.forEach((node, idx) => {
        if (!node) return;
        const r = node.getBoundingClientRect();
        const cardCenter = r.top + r.height / 2;
        const dist = Math.abs(cardCenter - targetCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });
      setProcessFocusIdx(closestIdx);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    const track = pricingTrackRef.current;
    if (!track) return;
    const handleTrackScroll = () => {
      const children = Array.from(track.children) as HTMLElement[];
      if (!children.length) return;
      let closest = 0;
      let minDist = Number.POSITIVE_INFINITY;
      children.forEach((child, idx) => {
        const dist = Math.abs(child.offsetLeft - track.offsetLeft - track.scrollLeft);
        if (dist < minDist) {
          minDist = dist;
          closest = idx;
        }
      });
      setActivePricingIdx(closest);
    };
    track.addEventListener('scroll', handleTrackScroll, { passive: true });
    return () => track.removeEventListener('scroll', handleTrackScroll);
  }, []);

  const scrollToProcessStep = (idx: number) => {
    const el = processStepRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setProcessFocusIdx(idx);
    }
  };

  return (
    <LandingLayout
      navAnchors={NAV_ANCHORS}
      whatsappMessage={LANDING_WHATSAPP_MESSAGES.debtRecovery}
      serviceName="Parādu piedziņa"
      onOpenPolicy={onOpenPolicy}
    >
      <LandingSEOHead
        title="Parādu piedziņa un atgūšana Latvijā | JustioPro"
        description="Profesionāla pirmstiesas parādu piedziņa no 79 EUR un parāda piedziņa tiesas ceļā. Bezmaksas sākotnējā konsultācija līdz 15 min. Rīga un visa Latvija."
        keywords="parādu piedziņa, parādu atgūšana, pirmstiesas parādu piedziņa, parāda piedziņa tiesas ceļā, juridiskā palīdzība parādu piedziņā, fiksētas maksas parādu piedziņa, JustioPro"
        canonicalPath="/paradu-piedzina"
        serviceName="Parādu piedziņa un zaudējumu atgūšana"
        serviceDescription="JustioPro juridiskā palīdzība parādu piedziņā un parādu atgūšanā uzņēmumiem un privātpersonām: pirmstiesas parādu piedziņa par skaidru maksu no 79 EUR, saistību piespiedu izpilde brīdinājuma kārtībā, vienkāršotā procedūra, tiesvedība un spriedumu izpilde."
        ogImage="/Bezmaksas%20konsult%C4%81cija.webp"
        serviceTypes={[
          'Parādu piedziņa',
          'Parādu atgūšana',
          'Pirmstiesas parādu piedziņa',
          'Parāda piedziņa tiesas ceļā',
          'Juridiskā palīdzība parādu piedziņā',
        ]}
        offers={SEO_OFFERS}
        faqItems={SEO_FAQ_ITEMS}
      />

      {/* 1. HERO SECTION (Charcoal-Gunmetal Anchor + Mobile First-Viewport Image + Desktop 7:5 Split) */}
      <section className="jp-landing-hero-glow border-b border-[#C9A45C]/30 pt-4 pb-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="grid grid-cols-1 gap-4 lg:gap-x-10 lg:gap-y-5 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:items-start">
            {/* Text Block (Mobile: top / Desktop: col 1-7, row 1) */}
            <div className="order-1 lg:col-span-7 lg:col-start-1 lg:row-start-1 flex flex-col justify-center space-y-2.5 sm:space-y-5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs font-medium uppercase tracking-widest text-[#DFBE78]">
                <span>Parādu piedziņa</span>
                <span aria-hidden="true">·</span>
                <span>Pirmstiesas un tiesas process</span>
                <span aria-hidden="true">·</span>
                <span>Visa Latvija</span>
              </div>

              <h1 className="jp-landing-display text-[26px] sm:text-5xl lg:text-[50px] font-semibold tracking-tight text-white leading-[1.12] max-w-2xl">
                Parādu piedziņa – palīdzēsim atgūt to, kas Jums pienākas
              </h1>

              <p className="text-[14px] sm:text-lg font-light leading-snug sm:leading-relaxed text-slate-200 max-w-2xl">
                Neapmaksāti rēķini, aizdevumi un citas neizpildītas saistības uzņēmumiem un privātpersonām – no pirmstiesas pieprasījuma līdz pārstāvībai tiesā un sprieduma izpildei.
              </p>
            </div>

            {/* Right Column on Desktop / Split on Mobile so image sits in first mobile viewport */}
            <div className="contents lg:flex lg:flex-col lg:gap-4 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2">
              <div className="order-2 lg:order-none relative overflow-hidden rounded-2xl border border-[#C9A45C]/45 bg-[#151922] aspect-[3/2] max-h-[230px] sm:max-h-none w-full mx-auto shadow-xl">
                <img
                  src="/Bezmaksas%20konsult%C4%81cija.webp"
                  alt="Parādu piedziņa un bezmaksas sākotnējā konsultācija Latvijā — JustioPro juridiskie pakalpojumi"
                  referrerPolicy="no-referrer"
                  width={1536}
                  height={1024}
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="order-4 lg:order-none jp-landing-card-graphite rounded-2xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
                  <Scale className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Individuāla stratēģija</span>
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-white">
                  Rīcības plāns, kas balstīts uz Jūsu situāciju
                </h3>
                <p className="text-xs sm:text-sm font-light text-slate-200 leading-relaxed">
                  Pirms piedziņas procesa uzsākšanas izvērtējam prasījuma tiesisko pamatojumu, pieejamos pierādījumus un parāda atgūšanas iespējas, lai noteiktu piemērotāko turpmākās rīcības ceļu.
                </p>
              </div>
            </div>

            {/* CTAs (Mobile: below hero image / Desktop: col 1-7, row 2 right below text) */}
            <div className="order-3 lg:col-span-7 lg:col-start-1 lg:row-start-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <WhatsAppButton
                message={LANDING_WHATSAPP_MESSAGES.debtRecovery}
                serviceName="Parādu piedziņa"
                placement="hero_primary"
                label="Bezmaksas konsultācija WhatsApp"
              />
              <ApplyFormButton />
              <a
                href="#process"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 px-2 py-2 text-xs sm:text-sm font-medium text-[#DFBE78] hover:underline sm:whitespace-nowrap shrink-0"
              >
                <span>Kā notiek parāda piedziņa?</span>
                <ArrowDown className="h-4 w-4 text-[#DFBE78]" />
              </a>
            </div>
          </div>

          {/* 3-Column Hero Pillar Strip */}
          <div className="pt-6 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-[#C9A45C]/25 bg-[#151922]/85 p-4 space-y-1">
              <h3 className="text-sm font-semibold text-[#DFBE78]">Pirmstiesas parādu piedziņa</h3>
              <p className="text-xs sm:text-sm font-light text-slate-300 leading-relaxed">
                Juridiski pamatoti maksājuma pieprasījumi, brīdinājumi un vienošanās par parāda atmaksu.
              </p>
            </div>
            <div className="rounded-xl border border-[#C9A45C]/25 bg-[#151922]/85 p-4 space-y-1">
              <h3 className="text-sm font-semibold text-[#DFBE78]">Skaidras un paredzamas izmaksas</h3>
              <p className="text-xs sm:text-sm font-light text-slate-300 leading-relaxed">
                Neapstrīdētiem naudas prasījumiem piedāvājam fiksētas maksas pirmstiesas piedziņas pakalpojumu.
              </p>
            </div>
            <div className="rounded-xl border border-[#C9A45C]/25 bg-[#151922]/85 p-4 space-y-1">
              <h3 className="text-sm font-semibold text-[#DFBE78]">Tiesvedība un spriedumu izpilde</h3>
              <p className="text-xs sm:text-sm font-light text-slate-300 leading-relaxed">
                Pieteikumi tiesai, juridiskā pārstāvība un sadarbība ar zvērinātiem tiesu izpildītājiem.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICE DESCRIPTION (Charcoal Canvas) */}
      <section id="apraksts" className="jp-landing-canvas-obsidian scroll-mt-20 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
                Pakalpojuma apraksts
              </div>
              <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
                No pirmā maksājuma pieprasījuma līdz parāda piedziņai tiesas ceļā
              </h2>
              <div className="jp-landing-card-graphite rounded-2xl p-5 space-y-3 mt-4">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Bezmaksas sākotnējā konsultācija</span>
                </div>
                <p className="text-xs sm:text-sm font-light text-slate-200 leading-relaxed">
                  Līdz 15 minūtēm situācijas noskaidrošanai, risinājumu pārrunāšanai un izmaksu orientiera saņemšanai.
                </p>
                <a
                  href="#bezmaksas-konsultacija"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFBE78] hover:underline"
                >
                  <span>Uzzināt konsultācijas nosacījumus</span>
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base font-light leading-relaxed text-slate-300">
              <p>
                Neapmaksāts rēķins vai neatdots aizdevums ne vienmēr nozīmē, ka uzreiz jāvēršas tiesā. Daudzos gadījumos atgūšanu iespējams uzsākt ar juridiski korektu pirmstiesas maksājuma pieprasījumu un pārrunām ar parādnieku.
              </p>
              <p>
                Ja pirmstiesas risinājums nedod rezultātu, palīdzam izvēlēties piemērotāko tiesas procedūru, organizējam sprieduma izpildi sadarbībā ar zvērinātiem tiesu izpildītājiem, kā arī izvērtējam ES pārrobežu instrumentus.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="jp-landing-divider mx-auto max-w-6xl" />

      {/* 3. MŪSU PIEDĀVĀTIE PAKALPOJUMI (Sticky Stacking Dossier Deck — Desktop & Mobile) */}
      <section id="pakalpojumi" className="jp-landing-canvas-graphite scroll-mt-20 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
                Mūsu piedāvātie pakalpojumi
              </div>
              <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
                Juridiskie risinājumi visos būtiskākajos parādu piedziņas posmos
              </h2>
              <p className="text-xs sm:text-sm font-light leading-relaxed text-slate-300">
                Apskatiet mūsu piedāvātos pakalpojumus – no pirmstiesas maksājuma pieprasījumiem līdz spriedumu izpildei.
              </p>
              <div className="hidden lg:flex flex-wrap gap-2 pt-2">
                {CORE_CAPABILITIES.map((item) => (
                  <a
                    key={item.num}
                    href={`#debt-cap-${item.num}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById(`debt-cap-${item.num}`)
                        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                    className="jp-landing-numerals rounded-lg border border-[#C9A45C]/35 bg-[#1D222D] px-2.5 py-1 text-xs font-semibold text-[#DFBE78] hover:border-[#DFBE78] transition-colors"
                  >
                    {item.num}
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 pb-4">
              {CORE_CAPABILITIES.map((item) => {
                const IconComponent = item.icon;
                return (
                  <article
                    id={`debt-cap-${item.num}`}
                    key={item.num}
                    className={`sticky ${item.stackOffset} jp-landing-card-obsidian rounded-2xl border-t-2 border-t-[#C9A45C]/80 p-5 sm:p-7 space-y-3 shadow-2xl scroll-mt-24`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="jp-landing-display jp-landing-numerals text-lg sm:text-xl font-semibold tracking-wider text-[#DFBE78]">
                        {item.num}
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C9A45C]/45 bg-[#C9A45C]/12 text-[#DFBE78] shrink-0">
                        <IconComponent className="h-4.5 w-4.5" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="text-base sm:text-xl font-semibold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm font-light leading-relaxed text-slate-200">
                      {item.desc}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="jp-landing-divider mx-auto max-w-6xl" />

      {/* 4. FIXED-FEE DEBT RECOVERY SPOTLIGHT (Collapsing Sticky Folder Stack — Desktop & Mobile) */}
      <section id="fikseta-maksa" className="jp-landing-canvas-obsidian scroll-mt-20 border-t border-white/10 py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
              <Coins className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Parādu piedziņa par fiksētu maksu</span>
            </div>
            <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
              Atgūstiet neapmaksātos rēķinus ar iepriekš zināmām izmaksām
            </h2>
            <p className="text-sm sm:text-base font-light leading-relaxed text-slate-200">
              Ja Jums ir neapmaksāts rēķins vai cits dokumentāri pamatots naudas prasījums, kura esamību, pamatojumu un apmēru parādnieks nav apstrīdējis, piedāvājam pirmstiesas parādu piedziņas pakalpojumu par fiksētu maksu.
            </p>
          </div>

          <div className="space-y-5 pb-4">
            {/* Folder Card 01: Undisputed Claim Definition */}
            <article className="sticky top-[64px] lg:top-[84px] z-10 jp-landing-card-graphite rounded-2xl border-t-2 border-t-[#C9A45C]/80 p-5 sm:p-7 space-y-4 shadow-2xl">
              <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                <span className="jp-landing-display jp-landing-numerals text-sm sm:text-base font-semibold text-[#DFBE78] shrink-0">
                  01
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C9A45C]/45 bg-[#C9A45C]/12 text-[#DFBE78] shrink-0">
                  <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-white leading-snug">
                  Ko šajā gadījumā saprotam ar neapstrīdētu prasījumu?
                </h3>
              </div>
              <div className="space-y-3 text-sm sm:text-[15px] font-light leading-relaxed text-slate-200">
                <p>
                  Tas ir naudas prasījums, kuram ir dokumentāri pierādāms tiesiskais pamats un kura izpildes termiņš ir iestājies, bet parādnieks nav izteicis konkrētus iebildumus pret parāda esamību, pamatojumu vai apmēru.
                </p>
                <p>
                  Piemēram, neapmaksāts rēķins par piegādātām precēm vai sniegtajiem pakalpojumiem, neatmaksāts aizdevums vai kavēta īres maksa, ja attiecīgās saistības ir pienācīgi dokumentētas.
                </p>
              </div>
            </article>

            {/* Folder Card 02: Included Scope */}
            <article className="sticky top-[116px] lg:top-[142px] z-20 jp-landing-card-graphite rounded-2xl border-t-2 border-t-[#DFBE78] p-5 sm:p-7 space-y-4 shadow-2xl">
              <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                <span className="jp-landing-display jp-landing-numerals text-sm sm:text-base font-semibold text-[#DFBE78] shrink-0">
                  02
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C9A45C]/45 bg-[#C9A45C]/12 text-[#DFBE78] shrink-0">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-white leading-snug">
                  Fiksētās maksas pirmstiesas pakalpojumā var ietilpt:
                </h3>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm font-light text-slate-200">
                {FIXED_FEE_INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-[#DFBE78] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Folder Card 03: Exceptions */}
            <article className="sticky top-[168px] lg:top-[200px] z-30 jp-landing-card-graphite rounded-2xl border-t-2 border-t-[#C9A45C]/80 p-5 sm:p-7 space-y-4 shadow-2xl">
              <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                <span className="jp-landing-display jp-landing-numerals text-sm sm:text-base font-semibold text-[#DFBE78] shrink-0">
                  03
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C9A45C]/45 bg-[#C9A45C]/12 text-[#DFBE78] shrink-0">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-white leading-snug">
                  Kad fiksētās maksas pakalpojums nav piemērojams?
                </h3>
              </div>
              <div className="space-y-3 text-sm sm:text-[15px] font-light leading-relaxed text-slate-200">
                <p>
                  Šis piedāvājums nav paredzēts gadījumiem, kuros nepieciešama padziļināta strīda izskatīšana vai individuāla tiesvedības stratēģija. Piemēram, ja parādnieks apstrīd saistību esamību vai rēķina summu, norāda uz preču vai pakalpojumu trūkumiem, apgalvo, ka saistības nav izpildītas, vai pastāv pretprasījumi un savstarpēji ieskaita prasījumi.
                </p>
                <p>
                  Parādnieka klusēšana pati par sevi nenozīmē, ka viņš ir atzinis parādu vai piekritis tā pamatotībai. Tāpēc katru prasījumu pirms sadarbības uzsākšanas izvērtējam individuāli.
                </p>
              </div>
            </article>
          </div>

          {/* Scope Boundary Notice + CTA */}
          <div className="jp-landing-card-graphite rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-3xl text-xs sm:text-sm font-light leading-relaxed text-slate-200">
              <p>
                <strong className="font-semibold text-white">
                  Fiksētā maksa attiecas tikai uz saskaņoto pirmstiesas piedziņas apjomu.
                </strong>{' '}
                Detalizēts izcenojums un izņēmumu nosacījumi norādīti zemāk sadaļā{' '}
                <a href="#cenas" className="text-[#DFBE78] font-medium hover:underline">
                  Cenas
                </a>
                .
              </p>
            </div>
            <div className="w-full lg:w-auto shrink-0">
              <WhatsAppButton
                message={LANDING_WHATSAPP_MESSAGES.debtRecovery}
                serviceName="Parādu piedziņa par fiksētu maksu"
                placement="fixed_fee_spotlight"
                label="Noskaidrot fiksētās maksas piedāvājumu WhatsApp"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="jp-landing-divider mx-auto max-w-6xl" />

      {/* 5. PRICING SECTION (Gunmetal Grey Canvas + Clear Tabular Gold Numerals) */}
      <section id="cenas" className="jp-landing-canvas-graphite scroll-mt-20 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
              Cik maksā parādu piedziņas pakalpojumi?
            </div>
            <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
              Skaidras izmaksas pirms sadarbības uzsākšanas
            </h2>
            <p className="text-sm sm:text-base font-light leading-relaxed text-slate-200">
              Pakalpojuma izmaksas ir atkarīgas no parāda apmēra, dokumentu skaita, prasījuma sarežģītības un nepieciešamā juridiskā darba apjoma.
            </p>
            <p className="text-sm sm:text-base font-medium text-[#DFBE78]">
              Neapstrīdētiem naudas prasījumiem piedāvājam fiksētas maksas pirmstiesas piedziņas pakalpojumu:
            </p>
          </div>

          <div
            ref={pricingTrackRef}
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-visible sm:grid sm:grid-cols-2 lg:grid-cols-4 xl:gap-5 items-stretch jp-landing-no-scrollbar"
          >
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.tier}
                className="w-[78vw] max-w-[300px] sm:w-auto sm:max-w-none shrink-0 snap-start jp-landing-card-obsidian rounded-2xl border-t-2 border-t-[#C9A45C] p-5 xl:p-6 flex flex-col"
              >
                <h3 className="text-base font-semibold text-white leading-snug lg:min-h-[3rem] mb-4">
                  {tier.tier}
                </h3>
                <div className="pt-3.5 border-t border-white/10 space-y-1.5 flex-1">
                  <div className="text-xs font-medium text-slate-300">
                    Pakalpojuma maksa:
                  </div>
                  <div className="jp-landing-display jp-landing-numerals text-lg sm:text-[19px] font-semibold text-[#DFBE78] leading-snug">
                    {tier.price}
                  </div>
                  {tier.extra && (
                    <p className="text-xs lg:text-[10.5px] xl:text-xs font-normal text-slate-200 leading-relaxed tracking-[-0.01em] whitespace-normal sm:whitespace-nowrap">
                      {tier.extra}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="flex sm:hidden items-center justify-center gap-1.5 -mt-6">
            {PRICING_TIERS.map((tier, idx) => (
              <span
                key={tier.tier}
                aria-hidden="true"
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activePricingIdx === idx ? 'w-5 bg-[#DFBE78]' : 'w-1.5 bg-white/25'
                }`}
              />
            ))}
          </div>

          <div className="jp-landing-card-obsidian rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl text-xs sm:text-sm font-light leading-relaxed text-slate-300">
              <p>
                Norādītās cenas ir sākotnējs piedāvājums vienkāršiem pirmstiesas piedziņas gadījumiem; galīgā maksa tiek saskaņota pirms darba uzsākšanas. Apstrīdētiem prasījumiem un tiesvedībai izmaksas nosakām individuāli.
              </p>
              <p>
                Tiesas valsts nodevas, tiesu izpildītāja izdevumi, notāru un citu trešo personu pakalpojumi nav iekļauti fiksētajā maksā un tiek aprēķināti atsevišķi.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
              <WhatsAppButton
                message={LANDING_WHATSAPP_MESSAGES.debtRecovery}
                serviceName="Parādu piedziņa — izmaksu aprēķins"
                placement="pricing_cta"
                label="Noskaidrot izmaksas WhatsApp"
              />
              <ApplyFormButton />
            </div>
          </div>
        </div>
      </section>

      {/* 6. SADARBĪBAS PROCESS (Viewport-Center Spotlight Focus + Pinned Slim Reading Meter + Parallax Backdrop) */}
      <section
        id="process"
        ref={processSectionRef}
        className="relative overflow-x-clip jp-landing-canvas-obsidian scroll-mt-20 border-y border-white/10 py-14 sm:py-20"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={legalMonochromeBackdrop}
            alt=""
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center grayscale contrast-110 opacity-[0.38]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#101319]/75 via-[#101319]/55 to-[#101319]/82" />
        </div>
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
                Sadarbības process
              </div>
              <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight drop-shadow-sm">
                Kā notiek parāda piedziņa – četri skaidri soļi
              </h2>
            </div>
            <WhatsAppButton
              message={LANDING_WHATSAPP_MESSAGES.debtRecovery}
              serviceName="Parādu piedziņa"
              placement="process_header"
              label="Uzsākt situācijas izvērtēšanu"
              variant="secondary"
            />
          </div>

          {/* Pinned Slim Step Tracker & Live Reading Meter (Desktop & Mobile) */}
          <div className="sticky top-[52px] sm:top-[72px] z-20 -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="rounded-xl border border-[#C9A45C]/35 bg-[#12161E]/92 backdrop-blur-md px-3.5 py-2.5 shadow-lg space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto jp-landing-no-scrollbar">
                  {PROCESS_STEPS.map((s, idx) => {
                    const isActive = idx === processFocusIdx;
                    return (
                      <button
                        key={s.step}
                        type="button"
                        onClick={() => scrollToProcessStep(idx)}
                        className={`jp-landing-numerals shrink-0 rounded-md px-2 py-1 font-semibold transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#C9A45C]/25 text-[#DFBE78] border border-[#C9A45C]/60'
                            : 'text-slate-400 hover:text-white border border-transparent'
                        }`}
                      >
                        {s.step} solis
                      </button>
                    );
                  })}
                </div>
                <span className="jp-landing-numerals shrink-0 font-semibold text-[#DFBE78]">
                  {processFocusIdx + 1} / {PROCESS_STEPS.length}
                </span>
              </div>
              <div className="h-[2px] w-full rounded-full bg-white/12 overflow-hidden">
                <div
                  style={{ width: `${processProgress}%` }}
                  className="h-full bg-gradient-to-r from-[#C9A45C] via-[#DFBE78] to-[#F3DC9F] transition-all duration-200 ease-out"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 sm:space-y-5 max-w-4xl mx-auto">
            {PROCESS_STEPS.map((item, idx) => {
              const StepIcon = item.icon;
              const isFocused = idx === processFocusIdx;
              return (
                <div
                  key={item.step}
                  ref={(el) => {
                    processStepRefs.current[idx] = el;
                  }}
                  onClick={() => setProcessFocusIdx(idx)}
                  className={`rounded-2xl p-5 sm:p-7 backdrop-blur-xs transition-[border-color,background-color,opacity,box-shadow] duration-300 border cursor-pointer ${
                    isFocused
                      ? 'bg-[#212734]/95 border-[#C9A45C]/80 shadow-xl shadow-[#C9A45C]/12 opacity-100'
                      : 'bg-[#171B24]/85 border-white/12 opacity-85'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                    <div className="flex items-center justify-between sm:flex-col sm:items-center gap-2 shrink-0">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors duration-300 ${
                          isFocused
                            ? 'border-[#DFBE78] bg-[#C9A45C]/20 text-[#DFBE78]'
                            : 'border-[#C9A45C]/30 bg-[#C9A45C]/8 text-slate-300'
                        }`}
                      >
                        <StepIcon className="h-4.5 w-4.5" aria-hidden="true" />
                      </div>
                      <span
                        className={`jp-landing-display jp-landing-numerals text-lg sm:text-xl font-semibold transition-colors duration-300 ${
                          isFocused ? 'text-[#DFBE78]' : 'text-slate-400'
                        }`}
                      >
                        {item.step}
                      </span>
                    </div>
                    <div className="space-y-2 flex-1">
                      <h3 className="text-base sm:text-xl font-semibold text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm font-light leading-relaxed text-slate-200">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. TARGET AUDIENCE (Gunmetal Grey Canvas) */}
      <section id="kam-paredzets" className="jp-landing-canvas-graphite scroll-mt-20 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
              Kam pakalpojums ir paredzēts?
            </div>
            <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
              Palīdzam uzņēmumiem un privātpersonām atgūt neatmaksātos parādus
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="jp-landing-card-obsidian rounded-2xl p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C9A45C]/45 bg-[#C9A45C]/12 text-[#DFBE78]">
                  <Building2 className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-white">Uzņēmumiem un komersantiem</h3>
              </div>
              <ul className="space-y-2.5 text-sm font-light text-slate-300">
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#DFBE78] shrink-0 mt-1" aria-hidden="true" />
                  <span>Neapmaksāti rēķini par piegādātām precēm vai sniegtajiem pakalpojumiem.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#DFBE78] shrink-0 mt-1" aria-hidden="true" />
                  <span>Kavēti maksājumi saskaņā ar komerclīgumiem un sadarbības vienošanos.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#DFBE78] shrink-0 mt-1" aria-hidden="true" />
                  <span>Nomas maksas parādi, līgumsodi un zaudējumu atlīdzināšanas prasījumi.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#DFBE78] shrink-0 mt-1" aria-hidden="true" />
                  <span>Parādi no ārvalstu biznesa partneriem un pārrobežu komercdarījumiem.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#DFBE78] shrink-0 mt-1" aria-hidden="true" />
                  <span>Debitoru prasījumu izvērtēšana un pirmstiesas piedziņas organizēšana.</span>
                </li>
              </ul>
            </div>

            <div className="jp-landing-card-obsidian rounded-2xl p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C9A45C]/45 bg-[#C9A45C]/12 text-[#DFBE78]">
                  <UserCheck className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-white">Privātpersonām</h3>
              </div>
              <ul className="space-y-2.5 text-sm font-light text-slate-300">
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#DFBE78] shrink-0 mt-1" aria-hidden="true" />
                  <span>Neatdoti aizdevumi un parādsaistības, kas izriet no parādzīmēm vai citām vienošanām.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#DFBE78] shrink-0 mt-1" aria-hidden="true" />
                  <span>Neapmaksāta īres maksa un komunālie maksājumi.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#DFBE78] shrink-0 mt-1" aria-hidden="true" />
                  <span>Zaudējumu atlīdzināšanas prasījumi līgumsaistību pārkāpuma gadījumā.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#DFBE78] shrink-0 mt-1" aria-hidden="true" />
                  <span>Parādu piedziņa vienkāršotās procedūras un brīdinājuma kārtības ietvaros.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. KĀPĒC IZVĒLĒTIES JUSTIOPRO? (Charcoal Canvas) */}
      <section id="kapec-justiopro" className="jp-landing-canvas-obsidian scroll-mt-20 border-t border-white/10 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Kāpēc izvēlēties JustioPro?</span>
            </div>
            <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
              Juridiskā kompetence, pārdomāta stratēģija un skaidra sadarbība
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_JUSTIOPRO_DEBT.map((item) => (
              <div
                key={item.num}
                className="jp-landing-card-graphite rounded-2xl p-6 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="jp-landing-display jp-landing-numerals text-xl font-semibold text-[#DFBE78]">
                    {item.num}
                  </span>
                  <Check className="h-4 w-4 text-[#DFBE78]" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm font-light leading-relaxed text-slate-300">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="jp-landing-divider mx-auto max-w-6xl" />

      {/* 9. BUJ — BIEŽĀK UZDOTIE JAUTĀJUMI PAR PARĀDU PIEDZIŅU (Gunmetal Grey Canvas + Right Sticky Anchor) */}
      <section id="buj" className="jp-landing-canvas-graphite scroll-mt-20 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Right Sticky Header + Quick Action Panel */}
            <div className="lg:col-span-4 lg:order-2 space-y-4 lg:sticky lg:top-24">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
                  <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Biežāk uzdotie jautājumi</span>
                </div>
                <h2 className="jp-landing-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                  FAQ – Biežāk uzdotie jautājumi par parādu piedziņu
                </h2>
              </div>

              <div className="jp-landing-card-obsidian rounded-2xl p-5 space-y-3.5">
                <p className="text-sm font-light leading-relaxed text-slate-300">
                  Ja Jums ir papildu jautājumi par parāda piedziņu, sazinieties ar mums WhatsApp – pārrunāsim Jūsu situāciju un iespējamos risinājumus.
                </p>
                <WhatsAppButton
                  message={LANDING_WHATSAPP_MESSAGES.debtRecovery}
                  serviceName="Parādu piedziņa — BUJ konsultācija"
                  placement="faq_sticky_panel"
                  label="Uzdot jautājumu WhatsApp"
                  variant="secondary"
                  className="w-full justify-center"
                />
              </div>
            </div>

            {/* Left Collapsible FAQ Accordion Cards */}
            <div className="lg:col-span-8 lg:order-1 space-y-3.5">
              {DEBT_BUJ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.question}
                    className={`jp-landing-card-obsidian rounded-2xl overflow-hidden transition-colors ${
                      isOpen ? 'border-[#C9A45C]/55' : ''
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`debt-faq-answer-${idx}`}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full px-5 sm:px-6 py-4.5 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C9A45C]"
                    >
                      <h3 className="text-base sm:text-lg font-semibold text-[#DFBE78] leading-snug">
                        {faq.question}
                      </h3>
                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 items-center justify-center rounded-lg border shrink-0 transition-colors duration-200 ${
                          isOpen
                            ? 'border-[#DFBE78] bg-[#C9A45C]/18 text-[#DFBE78]'
                            : 'border-[#C9A45C]/40 bg-[#161A22] text-[#DFBE78]'
                        }`}
                      >
                        <Plus
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-45' : ''
                          }`}
                        />
                      </span>
                    </button>
                    <div
                      id={`debt-faq-answer-${idx}`}
                      className={
                        isOpen
                          ? 'px-5 sm:px-6 pb-5 pt-0.5 text-sm font-light leading-relaxed text-slate-300 border-t border-white/8 block'
                          : 'hidden'
                      }
                    >
                      <p className="pt-3.5">{faq.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 10. FREE INITIAL CONSULTATION SPOTLIGHT (Compact Card) */}
      <section id="bezmaksas-konsultacija" className="jp-landing-canvas-obsidian scroll-mt-20 border-t border-white/10 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="jp-landing-card-graphite rounded-2xl border-[#C9A45C]/45 p-6 sm:p-8 space-y-5">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Nezināt, ar ko sākt?</span>
              </div>
              <h2 className="jp-landing-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                Bezmaksas sākotnējā konsultācija līdz 15 minūtēm
              </h2>
            </div>

            <p className="text-sm sm:text-base font-light leading-relaxed text-slate-200 max-w-3xl">
              Sazinieties ar JustioPro – noskaidrosim situācijas būtiskākos apstākļus, pārrunāsim iespējamos rīcības virzienus un sadarbības nosacījumus.
            </p>

            <div className="rounded-xl border border-[#C9A45C]/35 bg-[#151A24] p-4">
              <p className="text-sm font-medium leading-relaxed text-slate-100">
                Bezmaksas konsultācija neietver dokumentu detalizētu juridisko analīzi, juridiskā atzinuma sagatavošanu vai individuālas piedziņas stratēģijas izstrādi.
              </p>
            </div>

            <div className="pt-1">
              <WhatsAppButton
                message={LANDING_WHATSAPP_MESSAGES.debtRecovery}
                serviceName="Bezmaksas sākotnējā konsultācija parādu piedziņā"
                placement="free_consultation_spotlight"
                label="Pieteikt bezmaksas konsultāciju WhatsApp"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 11. CLOSING CTA SECTION + RELEVANT INTERNAL LINKS */}
      <section className="jp-landing-closing-obsidian border-t border-[#C9A45C]/30 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#DFBE78]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Atgūstiet kontroli pār saviem finanšu prasījumiem</span>
          </div>
          <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
            Neatlieciet parāda piedziņu – noskaidrojiet savas juridiskās iespējas rīkoties jau šodien!
          </h2>
          <p className="text-sm sm:text-base font-light text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Jo savlaicīgāk uzsākta rīcība, jo vairāk iespēju parāda atgūšanai. Sazinieties ar JustioPro, lai pārrunātu piemērotāko pirmstiesas vai tiesas risinājumu.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5 pt-2">
            <WhatsAppButton
              message={LANDING_WHATSAPP_MESSAGES.debtRecovery}
              serviceName="Parādu piedziņa"
              placement="closing_cta"
              label="Sazināties ar JustioPro WhatsApp"
            />
            <ApplyFormButton />
          </div>

          {/* Subtle Internal Navigation Links to Existing JustioPro Website Sections (BUJ link removed per request) */}
          <nav
            aria-label="Saistītās JustioPro mājaslapas sadaļas"
            className="pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-300"
          >
            <Link
              to="/darbibas-jomas"
              className="inline-flex items-center gap-1 hover:text-[#DFBE78] transition-colors"
            >
              <span>Visas darbības jomas</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DFBE78]" aria-hidden="true" />
            </Link>
            <Link
              to="/kontakti"
              className="inline-flex items-center gap-1 hover:text-[#DFBE78] transition-colors"
            >
              <span>Kontaktinformācija un pieteikuma forma</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DFBE78]" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </section>
    </LandingLayout>
  );
}
