import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Check,
  ArrowDown,
  ShieldCheck,
  Clock,
  FileSignature,
  Building2,
  KeyRound,
  Scale,
  ShoppingCart,
  SearchCheck,
  Building,
  ShieldAlert,
  Gavel,
  Globe2,
  Layers,
  Repeat,
  SlidersHorizontal,
  MessageSquare,
  FileSearch,
  Handshake,
  FileCheck2,
  TrendingUp,
  HelpCircle,
  ArrowUpRight,
  Coins,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { PolicyModalType } from '../../types';
import { LANDING_WHATSAPP_MESSAGES } from '../config/whatsapp';
import LandingLayout, { LandingNavAnchor } from '../components/LandingLayout';
import LandingSEOHead, { SEOFaqItem } from '../components/LandingSEOHead';
import WhatsAppButton from '../components/WhatsAppButton';
import b2bMonochromeBackdrop from '../../assets/images/b2b_legal_monochrome_scene_1797682590959.jpg';

interface BusinessServicesLandingPageProps {
  onOpenPolicy: (type: PolicyModalType) => void;
}

const NAV_ANCHORS: LandingNavAnchor[] = [
  { id: 'apraksts', label: 'Ārpakalpojums' },
  { id: 'pakalpojumi', label: 'Pakalpojumi' },
  { id: 'modeli', label: 'Modeļi' },
  { id: 'buj', label: 'BUJ' },
];

const HERO_BENEFITS = [
  {
    icon: Clock,
    title: 'Pirmā konsultācija bez maksas',
    desc: 'Pārrunāsim Jūsu uzņēmuma situāciju un nepieciešamo juridisko palīdzību.',
  },
  {
    icon: Coins,
    title: 'Elastīga pakalpojumu apmaksa',
    desc: 'Stundas likme, fiksēta maksa par konkrētu uzdevumu vai ikmēneša abonēšanas līgums.',
  },
  {
    icon: Repeat,
    title: 'Pastāvīga juridiskā apkalpošana',
    desc: 'Regulāra juridiskā palīdzība atbilstoši uzņēmuma darbības specifikai un nepieciešamajam pakalpojumu apjomam.',
  },
  {
    icon: FileCheck2,
    title: 'Operatīva dokumentu sagatavošana',
    desc: 'Saskaņojam izpildes termiņus atbilstoši uzdevuma sarežģītībai. Steidzamus jautājumus izvērtējam individuāli.',
  },
  {
    icon: Globe2,
    title: 'Attālināti visā Latvijā',
    desc: 'Sadarbojamies ar uzņēmumiem Latvijā un ārvalstu uzņēmējiem, kuri veic vai plāno komercdarbību Latvijā.',
  },
];

const COMPANY_GAINS = [
  {
    num: '01',
    title: 'Izmaksu efektivitāti',
    desc: 'nav nepieciešams uzturēt atsevišķu štata jurista darba vietu.',
  },
  {
    num: '02',
    title: 'Elastību',
    desc: 'juridisko pakalpojumu apjomu pielāgojam uzņēmuma faktiskajām vajadzībām.',
  },
  {
    num: '03',
    title: 'Juridisko drošību',
    desc: 'izvērtējam darījumu nosacījumus, līgumiskos riskus un iespējamos juridiskos sarežģījumus.',
  },
  {
    num: '04',
    title: 'Vienotu juridisko pieeju',
    desc: 'palīdzam uzturēt sakārtotu līgumisko un korporatīvo dokumentāciju.',
  },
  {
    num: '05',
    title: 'Laika ietaupījumu',
    desc: 'uzņemamies juridisko dokumentu sagatavošanu un konkrētu juridisko jautājumu risināšanu.',
  },
];

interface B2BServiceItem {
  num: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  title: string;
  intros: string[];
  listHeading?: string;
  bullets: string[];
  outro?: string;
  internalLink?: { to: string; label: string };
}

const B2B_SERVICES: B2BServiceItem[] = [
  {
    num: '01',
    icon: FileSignature,
    title: 'Līgumu sagatavošana, izvērtēšana un saskaņošana',
    intros: [
      'Sagatavojam, analizējam un pilnveidojam uzņēmuma darbībai nepieciešamos līgumus, ņemot vērā konkrētā darījuma mērķi, pušu intereses un iespējamos juridiskos riskus.',
    ],
    listHeading: 'Pakalpojumi ietver:',
    bullets: [
      'Pirkuma, piegādes un tirdzniecības līgumus.',
      'Pakalpojumu sniegšanas un uzņēmuma darbības līgumus.',
      'Sadarbības, izplatīšanas un franšīzes līgumus.',
      'Ražošanas, būvniecības un pārvadājumu līgumus.',
      'Aizdevuma, galvojuma un ķīlas līgumus.',
      'Nomas un īres līgumus.',
      'Konfidencialitātes līgumus (NDA).',
      'Personas datu apstrādes līgumus.',
      'Darba un citus uzņēmuma darbībai nepieciešamos līgumus.',
    ],
    outro:
      'Izvērtējam arī jau noslēgtu līgumu noteikumus, palīdzam identificēt nelabvēlīgus nosacījumus un sagatavot nepieciešamos grozījumus.',
  },
  {
    num: '02',
    icon: Building2,
    title: 'Komerctiesības un uzņēmumu korporatīvā apkalpošana',
    intros: [
      'Sniedzam juridisko palīdzību uzņēmumu dibināšanas, pārvaldības, reorganizācijas un citu korporatīvo jautājumu risināšanā.',
    ],
    listHeading: 'Pakalpojumi ietver:',
    bullets: [
      'SIA un citu komercsabiedrību dibināšanas dokumentu sagatavošanu.',
      'Dalībnieku, valdes un citu reģistrācijas datu izmaiņu noformēšanu.',
      'Pamatkapitāla palielināšanu un samazināšanu.',
      'Dalībnieku lēmumu un sapulču protokolu sagatavošanu.',
      'Statūtu un citu korporatīvo dokumentu izstrādi un grozīšanu.',
      'Kapitāldaļu atsavināšanas un iegādes darījumu dokumentāciju.',
      'Uzņēmumu reorganizācijas un likvidācijas dokumentu sagatavošanu.',
      'Patieso labuma guvēju informācijas un citu reģistrācijas jautājumu sakārtošanu.',
    ],
    outro:
      'Palīdzam nodrošināt, lai uzņēmuma korporatīvā dokumentācija un reģistrētā informācija atbilstu faktiskajai situācijai un piemērojamajām tiesību aktu prasībām.',
  },
  {
    num: '03',
    icon: SearchCheck,
    title: 'Juridiskā izpēte un korporatīvo darījumu izvērtēšana (Legal Due Diligence)',
    intros: [
      'Pirms uzņēmuma iegādes, kapitāldaļu iegādes, apvienošanās vai cita būtiska darījuma ir svarīgi identificēt juridiskos riskus un izvērtēt darījuma priekšnoteikumus.',
    ],
    listHeading: 'Veicam juridisko dokumentu un darījumu apstākļu izpēti, tostarp:',
    bullets: [
      'Uzņēmuma korporatīvās dokumentācijas izvērtēšanu.',
      'Būtiskāko līgumu un saistību analīzi.',
      'Tiesvedību un iespējamo strīdu risku izvērtēšanu.',
      'Īpašumtiesību un citu tiesisko attiecību pārbaudi.',
      'Būtisko juridisko risku identificēšanu.',
      'Juridisko atzinumu un izpētes rezultātu sagatavošanu.',
    ],
    outro:
      'Sniedzam arī juridiskus atzinumus par komerctiesiskiem un korporatīviem jautājumiem, kā arī palīdzam izvērtēt konkurences tiesību un negodīgas komercprakses jautājumus.',
  },
  {
    num: '04',
    icon: KeyRound,
    title: 'Nekustamo īpašumu darījumu juridiskā apkalpošana',
    intros: [
      'Nodrošinām juridisko palīdzību uzņēmumiem komerciālo un investīciju nekustamo īpašumu darījumos, izvērtējot darījuma nosacījumus un ar īpašumu saistītos juridiskos riskus.',
    ],
    listHeading: 'Pakalpojumi ietver:',
    bullets: [
      'Nekustamā īpašuma pirkuma un pārdevuma līgumu sagatavošanu un izvērtēšanu.',
      'Komerctelpu nomas un īres līgumu sagatavošanu.',
      'Nekustamā īpašuma dāvinājuma un citus atsavināšanas darījumus.',
      'Aizdevuma un hipotēkas darījumu dokumentācijas sagatavošanu.',
      'Īpašuma apgrūtinājumu, servitūtu un īpašumtiesību izvērtēšanu.',
      'Dokumentu sagatavošanu īpašumtiesību un citu tiesību nostiprināšanai Zemesgrāmatā.',
      'Nekustamā īpašuma sadalīšanas un apvienošanas juridisko jautājumu risināšanu.',
    ],
  },
  {
    num: '05',
    icon: Building,
    title: 'Nekustamo īpašumu pārvaldīšanas un apsaimniekošanas juridiskie jautājumi',
    intros: [
      'Sniedzam juridisko palīdzību komerciālo un dzīvojamo nekustamo īpašumu īpašniekiem, pārvaldniekiem un apsaimniekotājiem.',
    ],
    listHeading: 'Pakalpojumi ietver:',
    bullets: [
      'Nekustamo īpašumu pārvaldīšanas un apsaimniekošanas līgumu sagatavošanu un izvērtēšanu.',
      'Nomas un īres attiecību juridisko jautājumu risināšanu.',
      'Īrnieku un nomnieku saistību izpildes izvērtēšanu.',
      'Nomas, īres un apsaimniekošanas maksājumu parādu piedziņu.',
      'Brīdinājumu, paziņojumu un citu juridisko dokumentu sagatavošanu.',
      'Strīdu risināšanu ar īpašniekiem, nomniekiem, īrniekiem un pakalpojumu sniedzējiem.',
      'Juridisko pārstāvību tiesā likumā pieļautajos gadījumos.',
    ],
  },
  {
    num: '06',
    icon: ShoppingCart,
    title: 'E-komercijas uzņēmumu juridiskā apkalpošana',
    intros: [
      'E-komercijas uzņēmumu darbībā būtiska nozīme ir juridiski korektiem pārdošanas noteikumiem, patērētāju tiesību ievērošanai un personas datu aizsardzībai.',
      'Palīdzam interneta veikaliem, digitālo pakalpojumu sniedzējiem un tiešsaistes platformām sakārtot uzņēmuma juridisko dokumentāciju un ar e-komerciju saistītos jautājumus.',
    ],
    listHeading: 'Pakalpojumi ietver:',
    bullets: [
      'E-veikala lietošanas un pirkuma noteikumu sagatavošanu.',
      'Distances līgumu un pirmslīguma informācijas sagatavošanu.',
      'Atteikuma tiesību un preču atgriešanas kārtības izstrādi.',
      'Privātuma politiku un sīkdatņu politiku sagatavošanu.',
      'Abonēšanas un digitālā satura pārdošanas noteikumu izstrādi.',
      'Maksājumu, piegādes un preču atgriešanas nosacījumu juridisko izvērtēšanu.',
      'E-komercijas reklāmas un komercprakses juridisko izvērtēšanu.',
      'Sadarbības, piegādes un citu komercdarbības līgumu sagatavošanu.',
    ],
  },
  {
    num: '07',
    icon: ShieldAlert,
    title: 'Normatīvās atbilstības (Compliance), AML un KYC jautājumi',
    intros: [
      'Uzņēmuma darbības atbilstība normatīvo aktu prasībām ir būtiska gan juridisko risku pārvaldībai, gan uzticamu darījumu attiecību veidošanai.',
      'Sniedzam juridisko palīdzību normatīvās atbilstības jautājumos, izvērtējot uzņēmuma darbības specifiku un tam piemērojamās prasības.',
    ],
    listHeading: 'Pakalpojumi ietver:',
    bullets: [
      'AML prasību un uzņēmuma pienākumu izvērtēšanu.',
      'Iekšējās kontroles sistēmu un iekšējo procedūru izstrādi.',
      'KYC klientu un patieso labuma guvēju izpētes procedūru izstrādi.',
      'Klientu identifikācijas un izpētes dokumentācijas sagatavošanu.',
      'PEP, sankciju sarakstu un publiski pieejamās negatīvās informācijas pārbaudes procedūru izstrādi.',
      'Sankciju regulējuma prasību izvērtēšanu.',
      'GDPR un personas datu aizsardzības jautājumu risināšanu.',
      'Kiberdrošības regulējuma prasību juridisko izvērtēšanu.',
      'Uzņēmuma darbības juridiskās atbilstības un risku izvērtēšanu.',
    ],
    outro:
      'Pakalpojumu saturs un piemērojamās prasības tiek noteiktas atbilstoši konkrētā uzņēmuma darbības veidam un normatīvajam regulējumam.',
  },
  {
    num: '08',
    icon: Gavel,
    title: 'Komerciālo strīdu risināšana un parādu piedziņa',
    intros: [
      'Palīdzam uzņēmumiem risināt strīdus ar klientiem, piegādātājiem, sadarbības partneriem un citām darījumu pusēm, prioritāti piešķirot praktiskam un ekonomiski pamatotam risinājumam.',
    ],
    listHeading: 'Pakalpojumi ietver:',
    bullets: [
      'Juridisko situācijas un pierādījumu izvērtēšanu.',
      'Pretenziju, brīdinājumu un atbilžu sagatavošanu.',
      'Pirmstiesas parādu piedziņu.',
      'Vienošanos un izlīgumu sagatavošanu.',
      'Prasības pieteikumu un citu procesuālo dokumentu sagatavošanu.',
      'Juridisko pārstāvību tiesā likumā pieļautajos gadījumos.',
      'Spriedumu izpildes procesa juridisko jautājumu risināšanu sadarbībā ar zvērinātiem tiesu izpildītājiem.',
    ],
    internalLink: {
      to: '/paradu-piedzina',
      label: 'Uzzināt vairāk par parādu piedziņas pakalpojumiem',
    },
  },
];

const COOPERATION_MODELS = [
  {
    num: '01',
    icon: Layers,
    featured: false,
    title: 'Atsevišķi juridiskie pakalpojumi',
    paragraphs: [
      'Piemēroti konkrētu juridisku jautājumu risināšanai, piemēram, līgumu sagatavošanai, dokumentu izvērtēšanai, juridisku konsultāciju vai atzinumu saņemšanai un korporatīvo dokumentu sagatavošanai.',
      'Maksa tiek noteikta par konkrēto uzdevumu vai atbilstoši patērētajam darba laikam.',
    ],
  },
  {
    num: '02',
    icon: Repeat,
    featured: true,
    title: 'Pastāvīga juridiskā apkalpošana',
    paragraphs: [
      'Piemērota uzņēmumiem, kuriem regulāri nepieciešama juridiskā palīdzība ikdienas komercdarbībā.',
      'Noslēdzot ikmēneša abonēšanas līgumu, vienojamies par pakalpojumu apjomu, pieejamību, izpildes kārtību un fiksētu ikmēneša maksu.',
    ],
  },
  {
    num: '03',
    icon: SlidersHorizontal,
    featured: false,
    title: 'Individuāli pielāgota sadarbība',
    paragraphs: [
      'Ja uzņēmumam ir specifiskas vai mainīgas juridiskās vajadzības, izstrādājam individuālu sadarbības modeli, apvienojot atsevišķus pakalpojumus un regulāru juridisko apkalpošanu.',
      'Visos sadarbības modeļos pakalpojumu apjoms, izpildes termiņi un atlīdzība tiek saskaņoti pirms darba uzsākšanas.',
    ],
  },
];

const B2B_PROCESS = [
  {
    step: '01.',
    icon: MessageSquare,
    title: 'Sākotnējā konsultācija',
    desc: 'Pārrunājam uzņēmuma darbības specifiku, aktuālos juridiskos jautājumus un nepieciešamo palīdzību. Pirmā konsultācija bez maksas.',
  },
  {
    step: '02.',
    icon: FileSearch,
    title: 'Situācijas un vajadzību izvērtēšana',
    desc: 'Izvērtējam iesniegto informāciju, dokumentus un konkrētā uzdevuma apjomu. Nosakām iespējamo risinājumu un nepieciešamos turpmākos soļus.',
  },
  {
    step: '03.',
    icon: Handshake,
    title: 'Sadarbības nosacījumu saskaņošana',
    desc: 'Vienojamies par pakalpojuma apjomu, izpildes termiņu un atlīdzību – stundas likmi, fiksētu maksu vai ikmēneša abonēšanas modeli.',
  },
  {
    step: '04.',
    icon: Scale,
    title: 'Juridisko pakalpojumu sniegšana',
    desc: 'Sagatavojam nepieciešamos dokumentus, sniedzam juridiskos atzinumus, risinām juridiskos jautājumus un, ja nepieciešams, nodrošinām pārstāvību tiesā.',
  },
  {
    step: '05.',
    icon: ShieldCheck,
    title: 'Pastāvīga juridiskā apkalpošana',
    desc: 'Nepieciešamības gadījumā turpinām sadarbību ilgtermiņā, nodrošinot uzņēmumam regulāru juridisko palīdzību atbilstoši sadarbības nosacījumiem.',
  },
];

const BUSINESS_PROFILES = [
  {
    icon: Briefcase,
    title: 'Mazajiem un vidējiem uzņēmumiem',
    desc: 'Uzņēmumiem, kuriem nepieciešama profesionāla juridiskā palīdzība, bet nav lietderīgi uzturēt pilna laika štata jurista darba vietu.',
  },
  {
    icon: TrendingUp,
    title: 'Jaunuzņēmumiem un augošiem uzņēmumiem',
    desc: 'Uzņēmējiem, kuri uzsāk vai paplašina komercdarbību un kuriem nepieciešams sakārtot līgumus, korporatīvo dokumentāciju un uzņēmuma juridiskos procesus.',
  },
  {
    icon: Building2,
    title: 'Tirdzniecības, ražošanas un pakalpojumu uzņēmumiem',
    desc: 'Uzņēmumiem, kuru ikdienas darbība saistīta ar līgumiem, piegādātājiem, klientiem, sadarbības partneriem un komerciāliem darījumiem.',
  },
  {
    icon: ShoppingCart,
    title: 'E-komercijas un digitālajiem uzņēmumiem',
    desc: 'Interneta veikaliem, tiešsaistes platformām un digitālo pakalpojumu sniedzējiem, kuriem nepieciešama juridiski sakārtota pārdošanas vide un atbilstoša dokumentācija.',
  },
  {
    icon: KeyRound,
    title: 'Nekustamo īpašumu īpašniekiem un pārvaldniekiem',
    desc: 'Uzņēmumiem, kuri veic nekustamo īpašumu iegādi, pārdošanu, iznomāšanu, pārvaldīšanu vai apsaimniekošanu.',
  },
  {
    icon: Globe2,
    title: 'Ārvalstu uzņēmumiem un investoriem Latvijā',
    desc: 'Ārvalstu komersantiem, kuri plāno uzsākt vai attīstīt uzņēmējdarbību Latvijā un kuriem nepieciešama palīdzība Latvijas komerctiesību, līgumtiesību un citu juridisko jautājumu risināšanā.',
  },
];

const B2B_FAQ_ITEMS: SEOFaqItem[] = [
  {
    question: 'Vai juridiskais ārpakalpojums var aizstāt uzņēmuma štata juristu?',
    answer:
      'Daudzos gadījumos jā. Ja uzņēmumam nepieciešama regulāra juridiskā palīdzība, bet nav nepieciešams pilna laika jurists, juridiskais ārpakalpojums var būt piemērota alternatīva. Sadarbības apjomu un pieejamību nosakām atbilstoši uzņēmuma vajadzībām un noslēgtajam līgumam.',
  },
  {
    question: 'Vai iespējams saņemt tikai vienu konkrētu juridisko pakalpojumu?',
    answer:
      'Jā. Nav nepieciešams slēgt ilgtermiņa sadarbības vai abonēšanas līgumu. Varat vērsties pie mums arī viena konkrēta uzdevuma veikšanai, piemēram, līguma sagatavošanai, juridiskai konsultācijai vai uzņēmuma dokumentu izvērtēšanai.',
  },
  {
    question: 'Kā tiek noteikta juridisko pakalpojumu cena?',
    answer:
      'Atkarībā no uzdevuma specifikas un apjoma piemērojam stundas likmi, fiksētu maksu par konkrētu pakalpojumu vai ikmēneša abonēšanas maksu. Pirms darba uzsākšanas vienojamies par pakalpojuma apjomu, cenu un izpildes termiņu.',
  },
  {
    question: 'Cik ātri iespējams sagatavot līgumu vai citu juridisku dokumentu?',
    answer:
      'Izpildes termiņš ir atkarīgs no dokumenta veida, sarežģītības, nepieciešamās informācijas un saskaņošanas procesa. Vienkāršākus dokumentus iespējams sagatavot operatīvi, savukārt sarežģītākiem darījumiem nepieciešams ilgāks izvērtēšanas laiks. Steidzamus uzdevumus izvērtējam individuāli.',
  },
  {
    question: 'Vai juridiskos pakalpojumus iespējams saņemt attālināti?',
    answer:
      'Jā. Sadarbību iespējams organizēt pilnībā attālināti – sazinoties pa tālruni, e-pastu vai citiem elektroniskās saziņas līdzekļiem un apmainoties ar dokumentiem elektroniski. Nepieciešamības gadījumā iespējama arī tikšanās klienta birojā.',
  },
  {
    question: 'Vai uzņēmums var saņemt regulāru juridisko atbalstu ikdienas darbības jautājumos?',
    answer:
      'Jā! Piedāvājam uzņēmumiem pastāvīgu juridisko apkalpošanu, sniedzot konsultācijas ikdienas saimnieciskās darbības jautājumos, sagatavojot un izvērtējot līgumus un citus dokumentus, kā arī palīdzot risināt juridiskos jautājumus, kas rodas uzņēmuma darbības gaitā. Pakalpojuma apjomu un sadarbības modeli pielāgojam uzņēmuma vajadzībām.',
  },
];

const DESKTOP_RAIL_WIDTH_CLASSES = [
  'w-0',
  'w-[20%]',
  'w-[40%]',
  'w-[60%]',
  'w-[80%]',
  'w-full',
];

const MOBILE_RAIL_HEIGHT_CLASSES = [
  'h-0',
  'h-[20%]',
  'h-[40%]',
  'h-[60%]',
  'h-[80%]',
  'h-full',
];

export default function BusinessServicesLandingPage({
  onOpenPolicy,
}: BusinessServicesLandingPageProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);
  const processSectionRef = useRef<HTMLElement | null>(null);
  const [processProgressStep, setProcessProgressStep] = useState<number>(1);
  const [activeGainIdx, setActiveGainIdx] = useState<number>(0);
  const [isGainPaused, setIsGainPaused] = useState<boolean>(false);

  useEffect(() => {
    if (isGainPaused) return;
    const timer = window.setInterval(() => {
      setActiveGainIdx((prev) => (prev + 1) % COMPANY_GAINS.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [isGainPaused]);

  useEffect(() => {
    const handleScroll = () => {
      const el = processSectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.82;
      const end = vh * 0.25 - rect.height * 0.4;
      const ratio = (start - rect.top) / Math.max(1, start - end);
      const clamped = Math.max(0, Math.min(1, ratio));
      const step = Math.max(1, Math.min(5, Math.ceil(clamped * 5)));
      setProcessProgressStep(step);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <LandingLayout
      navAnchors={NAV_ANCHORS}
      whatsappMessage={LANDING_WHATSAPP_MESSAGES.businessServices}
      serviceName="Juridiskie pakalpojumi uzņēmumiem"
      onOpenPolicy={onOpenPolicy}
    >
      <LandingSEOHead
        title="Juridiskie pakalpojumi uzņēmumiem un ārpakalpojums | JustioPro"
        description="Profesionāli juridiskie pakalpojumi uzņēmumiem Latvijā: juridiskais ārpakalpojums, komerctiesības, līgumu sagatavošana, e-komercija, AML, KYC un Compliance."
        keywords="Juridiskie pakalpojumi uzņēmumiem, Juridiskais ārpakalpojums, Juridiskā apkalpošana uzņēmumiem, Juridiskie pakalpojumi uzņēmumiem Latvijā, Komerctiesības, Līgumu sagatavošana uzņēmumiem, Korporatīvās tiesības, Uzņēmumu juridiskā apkalpošana, E-komercijas juridiskie pakalpojumi, AML un KYC juridiskie pakalpojumi, Compliance juridiskie pakalpojumi, JustioPro"
        canonicalPath="/juridiskie-pakalpojumi-uznemumiem"
        serviceName="Juridiskie pakalpojumi uzņēmumiem"
        serviceDescription="JustioPro juridiskie pakalpojumi uzņēmumiem un juridiskais ārpakalpojums Latvijā: līgumu sagatavošana un izvērtēšana, komerctiesības un korporatīvās tiesības, Legal Due Diligence, nekustamo īpašumu darījumi un pārvaldīšana, e-komercijas juridiskie pakalpojumi, normatīvā atbilstība (Compliance, AML, KYC) un komerciālo strīdu risināšana."
        ogImage="/Pakalpojumi%20uz%C5%86%C4%93mumiem.webp"
        serviceTypes={[
          'Juridiskie pakalpojumi uzņēmumiem',
          'Juridiskais ārpakalpojums',
          'Juridiskā apkalpošana uzņēmumiem',
          'Juridiskie pakalpojumi uzņēmumiem Latvijā',
          'Komerctiesības',
          'Līgumu sagatavošana uzņēmumiem',
          'Korporatīvās tiesības',
          'Uzņēmumu juridiskā apkalpošana',
          'E-komercijas juridiskie pakalpojumi',
          'AML un KYC juridiskie pakalpojumi',
          'Compliance juridiskie pakalpojumi',
        ]}
        faqItems={B2B_FAQ_ITEMS}
      />

      {/* 1. HERO SECTION — Left Graphic Frame + Right Value Proposition + Unified Ledger Bar Below */}
      <section className="jp-landing-hero-glow border-b border-[#C9A45C]/30 py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 gap-8 lg:gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Image Column (Distinct from Debt Recovery's right-image hero) */}
            <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-4">
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-[#C9A45C]/45 bg-[#121620] shadow-xl">
                <img
                  src="/Pakalpojumi%20uz%C5%86%C4%93mumiem.webp"
                  alt="Juridiskie pakalpojumi uzņēmumiem Latvijā un juridiskais ārpakalpojums — JustioPro"
                  referrerPolicy="no-referrer"
                  width={1536}
                  height={1024}
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="jp-landing-card-graphite rounded-xl border border-[#C9A45C]/45 px-5 py-3.5 shadow-lg flex items-center gap-3">
                <Clock className="h-4.5 w-4.5 text-[#DFBE78] shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-sm font-bold text-[#DFBE78]">
                    Pirmā konsultācija bez maksas
                  </div>
                  <div className="text-xs font-light text-slate-300">
                    Pārrunāsim Jūsu uzņēmuma situāciju un nepieciešamo juridisko palīdzību.
                  </div>
                </div>
              </div>
            </div>

            {/* Right Proposition Column */}
            <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center space-y-5 sm:space-y-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium uppercase tracking-widest text-[#DFBE78]">
                <span>Juridiskais ārpakalpojums</span>
                <span aria-hidden="true">·</span>
                <span>Komerctiesības</span>
                <span aria-hidden="true">·</span>
                <span>Līgumi</span>
                <span aria-hidden="true">·</span>
                <span>Uzņēmumu juridiskā apkalpošana</span>
              </div>

              <h1 className="jp-landing-display text-3xl sm:text-5xl lg:text-[50px] font-semibold tracking-tight text-white leading-[1.12] max-w-2xl">
                Juridiskie pakalpojumi uzņēmumiem
              </h1>

              <div className="space-y-3.5 text-base sm:text-lg font-light leading-relaxed text-slate-200 max-w-2xl">
                <p>
                  Nodrošinām uzņēmumiem juridisko palīdzību ikdienas komercdarbībā, līgumattiecību veidošanā, darījumos un dažādu ikdienas juridisko jautājumu risināšanā. Saņemiet profesionālu juridisko apkalpošanu bez nepieciešamības uzturēt štata jurista darba vietu.
                </p>
                <p className="text-sm sm:text-base text-slate-300">
                  Neatkarīgi no tā, vai nepieciešams sagatavot vienu līgumu, atrisināt konkrētu juridisku jautājumu vai nodrošināt uzņēmumam pastāvīgu juridisko apkalpošanu, piedāvājam sadarbības modeli, kas pielāgots Jūsu biznesa vajadzībām.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-1">
                <WhatsAppButton
                  message={LANDING_WHATSAPP_MESSAGES.businessServices}
                  serviceName="Juridiskie pakalpojumi uzņēmumiem"
                  placement="hero_primary"
                  label="Pieteikt bezmaksas konsultāciju"
                />
                <a
                  href="#pakalpojumi"
                  className="jp-landing-secondary-btn inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold sm:whitespace-nowrap shrink-0"
                >
                  <span>Juridiskie pakalpojumi uzņēmumiem</span>
                  <ArrowDown className="h-4 w-4 text-[#DFBE78]" />
                </a>
              </div>
            </div>
          </div>

          {/* Architectural Unified Horizontal Ledger Bar (5 Client Value Pillars) */}
          <div className="space-y-4">
            <h2 className="jp-landing-display text-lg sm:text-2xl font-semibold text-white tracking-tight">
              Juridiskie pakalpojumi atbilstoši Jūsu uzņēmuma vajadzībām
            </h2>
            <div className="rounded-2xl border border-[#C9A45C]/30 bg-[#141821]/90 divide-y lg:divide-y-0 lg:divide-x divide-white/10 grid grid-cols-1 lg:grid-cols-5 overflow-hidden">
              {HERO_BENEFITS.map((benefit) => {
                const BenefitIcon = benefit.icon;
                return (
                  <div key={benefit.title} className="p-4 sm:p-5 space-y-2 flex flex-col">
                    <div className="flex items-center gap-2 text-[#DFBE78]">
                      <BenefitIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <h3 className="text-xs sm:text-sm font-semibold text-[#DFBE78] leading-snug">
                        {benefit.title}
                      </h3>
                    </div>
                    <p className="text-xs font-light text-slate-300 leading-relaxed">
                      {benefit.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUTSOURCING RATIONALE + VERTICAL GAINS LIST (Obsidian Asymmetric Split) */}
      <section id="apraksts" className="jp-landing-canvas-obsidian scroll-mt-20 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Editorial Narrative + Flexible Cooperation Callout */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
                  Juridiskais ārpakalpojums
                </div>
                <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
                  Kāpēc izvēlēties juridisko ārpakalpojumu?
                </h2>
                <h3 className="text-base sm:text-lg font-semibold text-[#DFBE78] leading-snug pt-1">
                  Profesionāla juridiskā apkalpošana bez štata jurista uzturēšanas izmaksām
                </h3>
              </div>

              <div className="space-y-4 text-sm sm:text-base font-light leading-relaxed text-slate-300">
                <p>
                  Uzņēmējdarbībā juridiski jautājumi rodas nepārtraukti – slēdzot līgumus, sadarbojoties ar klientiem un piegādātājiem, veicot izmaiņas uzņēmuma struktūrā vai risinot domstarpības ar darījumu partneriem.
                </p>
                <p>
                  Ne vienmēr ir nepieciešams pieņemt darbā pilna laika juristu. Juridiskais ārpakalpojums ļauj saņemt profesionālu juridisko palīdzību atbilstoši faktiskajai nepieciešamībai, nemaksājot par pastāvīgu darbinieka darba vietu un ar to saistītajām uzturēšanas izmaksām.
                </p>
                <p>
                  JustioPro nodrošina elastīgu sadarbības modeli – sākot ar atsevišķu dokumentu sagatavošanu un juridiskām konsultācijām līdz regulārai uzņēmuma juridiskajai apkalpošanai.
                </p>
              </div>

              <div className="pt-5 border-t border-[#C9A45C]/30 space-y-3.5">
                <div className="flex items-center gap-2.5">
                  <Briefcase className="h-4.5 w-4.5 text-[#DFBE78] shrink-0" aria-hidden="true" />
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    Elastīga sadarbība Jūsu biznesam
                  </h3>
                </div>
                <div className="space-y-2.5 text-sm font-light leading-relaxed text-slate-300">
                  <p>
                    Pakalpojumi pieejami Latvijas un ārvalstu uzņēmumiem, tostarp ārvalstu uzņēmējiem, kuri darbojas vai plāno uzsākt uzņēmējdarbību Latvijā.
                  </p>
                  <p>
                    Juridisko palīdzību sniedzam attālināti visā Latvijā vai, iepriekš vienojoties, tiekoties klienta birojā.
                  </p>
                  <p>
                    Sadarbībā ievērojam konfidencialitāti un rūpīgu attieksmi pret klienta sniegto informāciju un dokumentiem.
                  </p>
                </div>
                <div className="pt-2">
                  <WhatsAppButton
                    message={LANDING_WHATSAPP_MESSAGES.businessServices}
                    serviceName="Juridiskie pakalpojumi uzņēmumiem"
                    placement="outsource_card"
                    label="Pārrunāt sadarbības iespējas"
                    variant="secondary"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Vertical Numbered Company Gains Panel + Visual Showcase */}
            <div className="lg:col-span-6 space-y-6">
              <div
                className="jp-landing-card-graphite rounded-2xl p-6 sm:p-8 space-y-5"
                onMouseEnter={() => setIsGainPaused(true)}
                onMouseLeave={() => setIsGainPaused(false)}
                onTouchStart={() => setIsGainPaused(true)}
                onTouchEnd={() => setIsGainPaused(false)}
              >
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="space-y-0.5">
                    <h3 className="jp-landing-display text-lg sm:text-2xl font-semibold text-white tracking-tight">
                      Ko iegūst Jūsu uzņēmums?
                    </h3>
                    <div className="jp-landing-numerals text-xs font-medium text-[#DFBE78]">
                      {String(activeGainIdx + 1).padStart(2, '0')} / {String(COMPANY_GAINS.length).padStart(2, '0')}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      aria-label="Iepriekšējais ieguvums"
                      onClick={() =>
                        setActiveGainIdx((prev) => (prev - 1 + COMPANY_GAINS.length) % COMPANY_GAINS.length)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C9A45C]/45 bg-[#161A22] text-[#DFBE78] hover:border-[#DFBE78] transition-colors cursor-pointer"
                    >
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Nākamais ieguvums"
                      onClick={() =>
                        setActiveGainIdx((prev) => (prev + 1) % COMPANY_GAINS.length)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C9A45C]/45 bg-[#161A22] text-[#DFBE78] hover:border-[#DFBE78] transition-colors cursor-pointer"
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Vertical Auto-Carousel Spotlight Window */}
                <div className="relative h-[128px] sm:h-[116px] overflow-hidden rounded-xl border border-[#C9A45C]/35 bg-[#151A24] px-5 py-4">
                  {COMPANY_GAINS.map((gain, idx) => {
                    const isActive = idx === activeGainIdx;
                    const isAbove = idx < activeGainIdx;
                    return (
                      <div
                        key={gain.num}
                        aria-hidden={!isActive}
                        className={`absolute inset-0 px-5 py-4 flex flex-col justify-center gap-1.5 transition-all duration-500 ease-out ${
                          isActive
                            ? 'translate-y-0 opacity-100'
                            : isAbove
                              ? '-translate-y-full opacity-0 pointer-events-none'
                              : 'translate-y-full opacity-0 pointer-events-none'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="jp-landing-display jp-landing-numerals text-sm font-semibold text-[#DFBE78]">
                            {gain.num}
                          </span>
                          <span className="h-px flex-1 bg-[#C9A45C]/35" aria-hidden="true" />
                          <ShieldCheck className="h-4 w-4 text-[#DFBE78] shrink-0" aria-hidden="true" />
                        </div>
                        <div className="text-base sm:text-lg font-semibold text-white leading-snug">
                          {gain.title}
                        </div>
                        <p className="text-xs sm:text-sm font-light text-slate-300 leading-relaxed">
                          {gain.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Interactive Vertical Index Selector (All 5 items always visible & clickable) */}
                <ol className="divide-y divide-white/8">
                  {COMPANY_GAINS.map((gain, idx) => {
                    const isActive = idx === activeGainIdx;
                    return (
                      <li key={gain.num}>
                        <button
                          type="button"
                          onClick={() => setActiveGainIdx(idx)}
                          className={`w-full py-2.5 px-2.5 text-left flex items-center gap-3 rounded-lg transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#C9A45C]/12 text-white'
                              : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
                          }`}
                        >
                          <span
                            className={`jp-landing-display jp-landing-numerals text-xs font-semibold shrink-0 ${
                              isActive ? 'text-[#DFBE78]' : 'text-slate-400'
                            }`}
                          >
                            {gain.num}
                          </span>
                          <span className="text-xs sm:text-sm font-medium leading-snug flex-1">
                            {gain.title}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 rounded-full shrink-0 transition-all ${
                              isActive ? 'bg-[#DFBE78] scale-125' : 'bg-white/20'
                            }`}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-[#C9A45C]/40 bg-[#121620] shadow-xl">
                <img
                  src="/Pakalpojumi%20uz%C5%86%C4%93mumiem2.webp"
                  alt="JustioPro juridiskais ārpakalpojums un konsultācijas uzņēmumiem"
                  referrerPolicy="no-referrer"
                  width={1536}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="jp-landing-divider mx-auto max-w-6xl" />

      {/* 3. STICKY SERVICE DIRECTORY + SCROLLING SERVICE LEDGER (Gunmetal Grey Canvas) */}
      <section id="pakalpojumi" className="jp-landing-canvas-graphite scroll-mt-20 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Sticky Directory Rail (4 cols) */}
            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
              <div className="space-y-3">
                <div className="text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
                  Pilns juridiskais atbalsts biznesam
                </div>
                <h2 className="jp-landing-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                  Juridiskie pakalpojumi uzņēmumiem
                </h2>
                <p className="text-xs sm:text-sm font-light leading-relaxed text-slate-200">
                  Nodrošinām juridisko palīdzību dažādos uzņēmuma darbības posmos – no dibināšanas un ikdienas komercdarbības līdz darījumu strukturēšanai, juridisko risku izvērtēšanai un strīdu risināšanai.
                </p>
              </div>

              <nav
                aria-label="Uzņēmumu pakalpojumu saraksts"
                className="hidden lg:block rounded-2xl border border-white/10 bg-[#171B24]/90 p-3 divide-y divide-white/8"
              >
                {B2B_SERVICES.map((service) => (
                  <a
                    key={service.num}
                    href={`#b2b-${service.num}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById(`b2b-${service.num}`)
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="flex items-start gap-2.5 py-2 px-2 text-xs text-slate-300 hover:text-[#DFBE78] transition-colors rounded-lg hover:bg-white/[0.03]"
                  >
                    <span className="jp-landing-numerals font-semibold text-[#DFBE78] shrink-0">
                      {service.num}.
                    </span>
                    <span className="leading-snug">
                      {service.title.replace(/^\d+\.\s*/, '')}
                    </span>
                  </a>
                ))}
              </nav>

              <WhatsAppButton
                message={LANDING_WHATSAPP_MESSAGES.businessServices}
                serviceName="Juridiskie pakalpojumi uzņēmumiem"
                placement="services_sticky_cta"
                label="Pieteikt bezmaksas konsultāciju"
                variant="secondary"
                className="w-full justify-center"
              />
            </aside>

            {/* Right Scrolling Service Ledger Cards (8 cols) */}
            <div className="lg:col-span-8 space-y-5">
              {B2B_SERVICES.map((service) => {
                const IconComponent = service.icon;
                return (
                  <article
                    id={`b2b-${service.num}`}
                    key={service.num}
                    className="jp-landing-card-obsidian scroll-mt-24 rounded-2xl p-6 sm:p-7 space-y-5"
                  >
                    {/* Header & Intro Summary */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C9A45C]/45 bg-[#C9A45C]/12 text-[#DFBE78] shrink-0">
                          <IconComponent className="h-4.5 w-4.5" aria-hidden={true} />
                        </div>
                        <span className="jp-landing-numerals text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
                          Joma {service.num}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug">
                        {service.title}
                      </h3>
                      <div className="space-y-2 text-sm font-light leading-relaxed text-slate-300">
                        {service.intros.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </div>

                    {/* Checklist Matrix */}
                    {service.listHeading && (
                      <div className="pt-4 border-t border-white/10 space-y-3">
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#DFBE78]">
                          {service.listHeading}
                        </div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm font-light text-slate-200">
                          {service.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2.5">
                              <Check className="h-4 w-4 text-[#DFBE78] shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Outro & Optional Internal Link */}
                    {(service.outro || service.internalLink) && (
                      <div className="pt-3.5 border-t border-white/10 space-y-2.5">
                        {service.outro && (
                          <p className="text-xs sm:text-sm font-light leading-relaxed text-slate-300">
                            {service.outro}
                          </p>
                        )}
                        {service.internalLink && (
                          <Link
                            to={service.internalLink.to}
                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#DFBE78] hover:underline"
                          >
                            <span>{service.internalLink.label}</span>
                            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. COOPERATION MODELS (3-Column Stepped Comparison Matrix on Obsidian Canvas) */}
      <section id="modeli" className="jp-landing-canvas-obsidian scroll-mt-20 border-t border-white/10 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
                Juridiskās apkalpošanas modeļi
              </div>
              <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
                Izvēlieties savam uzņēmumam piemērotāko sadarbības modeli
              </h2>
              <p className="text-sm sm:text-base font-light leading-relaxed text-slate-300">
                Katram uzņēmumam ir atšķirīgas juridiskās vajadzības. Tāpēc piedāvājam vairākus sadarbības modeļus, kurus iespējams pielāgot uzņēmuma darbības apjomam un nepieciešamajam juridisko pakalpojumu apjomam.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {COOPERATION_MODELS.map((model) => {
              const ModelIcon = model.icon;
              return (
                <div
                  key={model.title}
                  className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-5 ${
                    model.featured
                      ? 'jp-landing-card-graphite border-[#C9A45C]/65'
                      : 'jp-landing-card-obsidian border-white/12'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C9A45C]/45 bg-[#C9A45C]/12 text-[#DFBE78] shrink-0">
                        <ModelIcon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="jp-landing-display jp-landing-numerals text-sm font-semibold text-[#DFBE78]">
                        {model.num}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-white leading-snug">
                      {model.title}
                    </h3>
                    <div className="space-y-3 text-sm font-light leading-relaxed text-slate-300">
                      {model.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. LIVE SCROLL-LINKED TIMELINE PROCESS (Distinct Clear Monochrome Corporate Legal Scene Backdrop) */}
      <section
        id="process"
        ref={processSectionRef}
        className="relative overflow-hidden jp-landing-canvas-obsidian scroll-mt-20 border-y border-white/10 py-14 sm:py-20"
      >
        <img
          src={b2bMonochromeBackdrop}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center grayscale contrast-110 opacity-[0.38]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#101319]/75 via-[#101319]/55 to-[#101319]/82"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
                <span>Sadarbības process</span>
                <span className="jp-landing-numerals text-[11px] font-medium text-slate-300">
                  {String(processProgressStep).padStart(2, '0')} / 05
                </span>
              </div>
              <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight drop-shadow-sm">
                Vienkārši, pārskatāmi un bez liekas birokrātijas
              </h2>
            </div>
            <WhatsAppButton
              message={LANDING_WHATSAPP_MESSAGES.businessServices}
              serviceName="Juridiskie pakalpojumi uzņēmumiem"
              placement="process_header"
              label="Pieteikt sākotnējo konsultāciju"
              variant="secondary"
            />
          </div>

          {/* Connected Scroll-Progress Timeline (Horizontal on Desktop, Vertical on Mobile) */}
          <div className="relative">
            {/* Desktop Horizontal Rail Track + Scroll-Filled Gold Beam */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-[10%] right-[10%] h-[2px] bg-white/15 rounded-full overflow-hidden"
            >
              <div
                className={`h-full bg-gradient-to-r from-[#C9A45C] via-[#DFBE78] to-[#F0D696] transition-all duration-500 ease-out ${DESKTOP_RAIL_WIDTH_CLASSES[processProgressStep]}`}
              />
            </div>

            {/* Mobile Vertical Rail Track + Scroll-Filled Gold Beam */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute left-[19px] top-6 bottom-6 w-[2px] bg-white/15 rounded-full overflow-hidden"
            >
              <div
                className={`w-full bg-gradient-to-b from-[#C9A45C] via-[#DFBE78] to-[#F0D696] transition-all duration-500 ease-out ${MOBILE_RAIL_HEIGHT_CLASSES[processProgressStep]}`}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 items-stretch">
              {B2B_PROCESS.map((item, idx) => {
                const StepIcon = item.icon;
                const isActive = idx + 1 <= processProgressStep;
                const isCurrent = idx + 1 === processProgressStep;
                return (
                  <div key={item.step} className="relative pl-12 lg:pl-0 flex flex-col items-stretch">
                    {/* Mobile Timeline Node */}
                    <div
                      aria-hidden="true"
                      className={`lg:hidden absolute left-0 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                        isActive
                          ? 'border-[#DFBE78] bg-[#C9A45C]/20 text-[#DFBE78] shadow-md shadow-[#C9A45C]/25'
                          : 'border-white/20 bg-[#141820] text-slate-400'
                      }`}
                    >
                      <StepIcon className="h-4 w-4" aria-hidden="true" />
                    </div>

                    {/* Desktop Timeline Node Badge */}
                    <div className="hidden lg:flex items-center justify-center mb-4 relative z-10">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-500 ${
                          isActive
                            ? 'border-[#DFBE78] bg-[#1C212C] text-[#DFBE78] shadow-lg shadow-[#C9A45C]/30'
                            : 'border-white/20 bg-[#141820] text-slate-400'
                        } ${isCurrent ? 'scale-110 ring-4 ring-[#C9A45C]/20' : 'scale-100'}`}
                      >
                        <StepIcon className="h-4.5 w-4.5" aria-hidden="true" />
                      </div>
                    </div>

                    <div
                      className={`jp-landing-card-graphite rounded-2xl bg-[#212734]/92 backdrop-blur-xs p-5 flex-1 flex flex-col space-y-2.5 transition-all duration-300 ${
                        isActive
                          ? 'border-[#C9A45C]/70 opacity-100'
                          : 'border-white/10 opacity-75'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`jp-landing-display jp-landing-numerals text-base font-semibold transition-colors duration-300 ${
                            isActive ? 'text-[#DFBE78]' : 'text-slate-400'
                          }`}
                        >
                          {item.step}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-semibold text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-light leading-relaxed text-slate-300">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. TARGET AUDIENCE — Clean 2-Column Editorial Index (Gunmetal Grey Canvas) */}
      <section id="kam-paredzets" className="jp-landing-canvas-graphite scroll-mt-20 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
              Biznesa klientiem
            </div>
            <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
              Kam paredzēti JustioPro juridiskie pakalpojumi?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y md:divide-y-0 border-y border-white/10">
            {BUSINESS_PROFILES.map((profile, idx) => {
              const ProfileIcon = profile.icon;
              const addTopBorderOnDesktop = idx >= 2 ? 'md:border-t md:border-white/10' : '';
              return (
                <div
                  key={profile.title}
                  className={`py-6 flex items-start gap-4 border-white/10 ${addTopBorderOnDesktop}`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C9A45C]/45 bg-[#161A22] text-[#DFBE78] shrink-0 mt-0.5">
                    <ProfileIcon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base sm:text-lg font-semibold text-white leading-snug">
                      {profile.title}
                    </h3>
                    <p className="text-sm font-light leading-relaxed text-slate-300">
                      {profile.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. FAQ / BUJ INTERACTIVE ACCORDION (Charcoal Canvas + Schema.org FAQPage) */}
      <section id="buj" className="jp-landing-canvas-obsidian scroll-mt-20 border-t border-white/10 py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#DFBE78]">
              <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Jautājumi un atbildes</span>
            </div>
            <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
              Biežāk uzdotie jautājumi
            </h2>
          </div>

          <div className="divide-y divide-white/10 rounded-2xl border border-white/12 bg-[#1D222D] overflow-hidden">
            {B2B_FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question} className="transition-colors hover:bg-white/[0.02]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="w-full px-5 sm:px-7 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <h3 className="text-sm sm:text-lg font-semibold text-[#DFBE78] leading-snug">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`h-5 w-5 text-[#DFBE78] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    className={
                      isOpen
                        ? 'px-5 sm:px-7 pb-5 text-sm font-light leading-relaxed text-slate-200 block'
                        : 'hidden'
                    }
                  >
                    <p>{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CLOSING CTA + RELEVANT INTERNAL LINKS (NO link to /buj) */}
      <section className="jp-landing-closing-obsidian border-t border-[#C9A45C]/30 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#DFBE78]">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Droša un sakārtota uzņēmējdarbība</span>
          </div>
          <h2 className="jp-landing-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
            Sakārtojiet sava uzņēmuma juridiskos jautājumus profesionāli
          </h2>
          <div className="space-y-3 text-sm sm:text-base font-light text-slate-300 max-w-2xl mx-auto leading-relaxed">
            <p>
              Juridiski pārdomāti līgumi, sakārtota uzņēmuma dokumentācija un savlaicīgi izvērtēti riski palīdz veidot drošāku uzņēmējdarbības vidi un izvairīties no nevajadzīgiem sarežģījumiem.
            </p>
            <p>
              Neatkarīgi no tā, vai nepieciešams atrisināt vienu konkrētu jautājumu vai nodrošināt uzņēmumam pastāvīgu juridisko apkalpošanu, JustioPro piedāvā profesionālus un Jūsu biznesa vajadzībām pielāgotus juridiskos pakalpojumus.
            </p>
            <p className="font-semibold text-slate-100 pt-1">
              Piesakieties bezmaksas sākotnējai konsultācijai un pārrunāsim, kā varam palīdzēt Jūsu uzņēmumam.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <WhatsAppButton
              message={LANDING_WHATSAPP_MESSAGES.businessServices}
              serviceName="Juridiskie pakalpojumi uzņēmumiem"
              placement="closing_cta"
              label="Pieteikt konsultāciju WhatsApp"
            />
          </div>

          {/* Relevant Internal Links (No link to /buj per request) */}
          <nav
            aria-label="Saistītās JustioPro lapas"
            className="pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-300"
          >
            <Link
              to="/paradu-piedzina"
              className="inline-flex items-center gap-1 hover:text-[#DFBE78] transition-colors"
            >
              <span>Parādu piedziņa</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DFBE78]" aria-hidden="true" />
            </Link>
            <Link
              to="/uznemumu-dibinasana-asv"
              className="inline-flex items-center gap-1 hover:text-[#DFBE78] transition-colors"
            >
              <span>Uzņēmumu dibināšana ASV</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DFBE78]" aria-hidden="true" />
            </Link>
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
              <span>Kontaktinformācija</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DFBE78]" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </section>
    </LandingLayout>
  );
}
