import "./hero-car-background.css";

/**
 * হিরো সেকশনের ব্যাকগ্রাউন্ড অ্যানিমেশন (কার্ড/ফ্রেম নেই)।
 * - ডেস্কটপ: হিরোর পেছনে absolute, দৃশ্য ডান-নিচে
 * - মোবাইল: হেডিংয়ের ওপরে সাধারণ ব্লক হিসেবে বসে
 * পেজ লোড হলে ভ্যান ঢোকে → বাড়ির সামনে থামে → স্থির থাকে। শুধু CSS, SSR-safe।
 */
const LOGO_FALLBACK = `<circle cx="152" cy="324" r="24" fill="#fff"/>
      <!-- rabbit mark -->
      <g fill="#FF6900"><ellipse cx="144" cy="312" rx="4" ry="11" transform="rotate(-10 144 312)"/><ellipse cx="160" cy="312" rx="4" ry="11" transform="rotate(10 160 312)"/><circle cx="152" cy="330" r="12"/></g>
      <circle cx="148" cy="328" r="1.8" fill="#fff"/><circle cx="156" cy="328" r="1.8" fill="#fff"/>`;
const SCENE_RAW = `<svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMax meet" style="overflow:visible" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rabbit Service van arriving at a house">
  <defs>
    <linearGradient id="hcbRoad" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#164A58"/><stop offset=".6" stop-color="#0F4C5C" stop-opacity=".9"/><stop offset="1" stop-color="#0F4C5C" stop-opacity="0"/></linearGradient>
    <linearGradient id="hcbVan" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F97316"/><stop offset="1" stop-color="#FF6900"/></linearGradient>
    <linearGradient id="hcbGlass" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#E0F2FE"/><stop offset="1" stop-color="#164A58"/></linearGradient>
    <linearGradient id="hcbBeam" x1="0" x2="1"><stop offset="0" stop-color="#fff6c9" stop-opacity=".7"/><stop offset="1" stop-color="#fff6c9" stop-opacity="0"/></linearGradient>
  </defs>

  <!-- stars -->
  <g fill="#fff">
    <circle class="hcb-star" cx="90" cy="60" r="1.8"/><circle class="hcb-star" cx="220" cy="110" r="1.4"/>
    <circle class="hcb-star" cx="380" cy="50" r="2"/><circle class="hcb-star" cx="520" cy="100" r="1.5"/>
    <circle class="hcb-star" cx="650" cy="46" r="1.8"/><circle class="hcb-star" cx="880" cy="90" r="1.5"/>
    <circle class="hcb-star" cx="300" cy="150" r="1.2"/><circle class="hcb-star" cx="820" cy="150" r="1.2"/>
  </g>
  <g fill="#fff"><circle class="hcb-star" cx="-434" cy="165" r="1"/><circle class="hcb-star" cx="222" cy="255" r="1.2"/><circle class="hcb-star" cx="-1031" cy="44" r="1"/><circle class="hcb-star" cx="244" cy="291" r="1.5"/><circle class="hcb-star" cx="-1159" cy="123" r="1.5"/><circle class="hcb-star" cx="-267" cy="98" r="1"/><circle class="hcb-star" cx="-328" cy="119" r="1"/><circle class="hcb-star" cx="-334" cy="149" r="1.2"/><circle class="hcb-star" cx="-725" cy="168" r="1.5"/><circle class="hcb-star" cx="125" cy="54" r="1.5"/><circle class="hcb-star" cx="188" cy="269" r="1.2"/><circle class="hcb-star" cx="-672" cy="136" r="1.8"/><circle class="hcb-star" cx="-254" cy="55" r="1.5"/><circle class="hcb-star" cx="-1371" cy="159" r="1.5"/><circle class="hcb-star" cx="682" cy="109" r="1.8"/><circle class="hcb-star" cx="335" cy="157" r="1.8"/><circle class="hcb-star" cx="448" cy="92" r="1.2"/><circle class="hcb-star" cx="-151" cy="142" r="1"/><circle class="hcb-star" cx="-1068" cy="33" r="1.8"/><circle class="hcb-star" cx="-252" cy="275" r="1.8"/><circle class="hcb-star" cx="4" cy="84" r="1.2"/><circle class="hcb-star" cx="-1128" cy="221" r="1.2"/><circle class="hcb-star" cx="406" cy="151" r="1.2"/><circle class="hcb-star" cx="57" cy="233" r="1.5"/><circle class="hcb-star" cx="887" cy="111" r="1.5"/><circle class="hcb-star" cx="-987" cy="41" r="1.2"/><circle class="hcb-star" cx="-264" cy="131" r="1"/><circle class="hcb-star" cx="-44" cy="100" r="1.5"/><circle class="hcb-star" cx="480" cy="23" r="1"/><circle class="hcb-star" cx="62" cy="52" r="1.5"/><circle class="hcb-star" cx="-61" cy="19" r="1.5"/><circle class="hcb-star" cx="-217" cy="174" r="1.2"/><circle class="hcb-star" cx="281" cy="49" r="1.5"/><circle class="hcb-star" cx="-616" cy="237" r="1.5"/><circle class="hcb-star" cx="-842" cy="138" r="1.8"/><circle class="hcb-star" cx="-750" cy="179" r="1"/><circle class="hcb-star" cx="88" cy="32" r="1.8"/><circle class="hcb-star" cx="-706" cy="196" r="1.5"/><circle class="hcb-star" cx="-211" cy="59" r="1.8"/><circle class="hcb-star" cx="-552" cy="227" r="1.2"/></g><circle cx="140" cy="130" r="34" fill="#E0F2FE" opacity=".95"/><circle cx="154" cy="122" r="30" fill="#2a0a73"/>

  <!-- far skyline (loops every 480px) -->
  <g class="hcb-far" opacity=".35" fill="#164A58">
    <g id="hcbSkylineFar">
      <rect x="0" y="330" width="50" height="90"/><rect x="60" y="300" width="40" height="120"/>
      <rect x="110" y="340" width="70" height="80"/><rect x="190" y="290" width="36" height="130"/>
      <rect x="236" y="320" width="60" height="100"/><rect x="306" y="345" width="50" height="75"/>
      <rect x="366" y="305" width="44" height="115"/><rect x="420" y="335" width="60" height="85"/>
    </g>
    <use href="#hcbSkylineFar" x="-1920"/><use href="#hcbSkylineFar" x="-1440"/><use href="#hcbSkylineFar" x="-960"/><use href="#hcbSkylineFar" x="-480"/><use href="#hcbSkylineFar" x="480"/><use href="#hcbSkylineFar" x="960"/><use href="#hcbSkylineFar" x="1440"/><use href="#hcbSkylineFar" x="1920"/>
  </g>
  <!-- near skyline with lit windows -->
  <g class="hcb-near" fill="#0F4C5C" opacity=".75">
    <g id="hcbSkylineNear">
      <rect x="20" y="350" width="70" height="80"/><rect x="130" y="330" width="56" height="100"/>
      <rect x="250" y="355" width="80" height="75"/><rect x="370" y="335" width="60" height="95"/>
      <g fill="#ffd88a" opacity=".7"><rect x="36" y="366" width="8" height="8"/><rect x="60" y="388" width="8" height="8"/><rect x="146" y="350" width="8" height="8"/><rect x="270" y="372" width="8" height="8"/><rect x="392" y="356" width="8" height="8"/></g>
    </g>
    <use href="#hcbSkylineNear" x="-1920"/><use href="#hcbSkylineNear" x="-1440"/><use href="#hcbSkylineNear" x="-960"/><use href="#hcbSkylineNear" x="-480"/><use href="#hcbSkylineNear" x="480"/><use href="#hcbSkylineNear" x="960"/><use href="#hcbSkylineNear" x="1440"/><use href="#hcbSkylineNear" x="1920"/>
  </g>

  <!-- ground + road -->
  <rect x="-3000" y="420" width="7000" height="120" fill="url(#hcbRoad)"/>
  <rect x="-3000" y="420" width="7000" height="4" fill="#F97316" opacity=".6"/>
  <g class="hcb-road-dash" fill="#DCECF2" opacity=".7"><rect x="-1200" y="482" width="60" height="6" rx="3"/><rect x="-1080" y="482" width="60" height="6" rx="3"/><rect x="-960" y="482" width="60" height="6" rx="3"/><rect x="-840" y="482" width="60" height="6" rx="3"/><rect x="-720" y="482" width="60" height="6" rx="3"/><rect x="-600" y="482" width="60" height="6" rx="3"/><rect x="-480" y="482" width="60" height="6" rx="3"/><rect x="-360" y="482" width="60" height="6" rx="3"/><rect x="-240" y="482" width="60" height="6" rx="3"/><rect x="-120" y="482" width="60" height="6" rx="3"/><rect x="0" y="482" width="60" height="6" rx="3"/><rect x="120" y="482" width="60" height="6" rx="3"/><rect x="240" y="482" width="60" height="6" rx="3"/><rect x="360" y="482" width="60" height="6" rx="3"/><rect x="480" y="482" width="60" height="6" rx="3"/><rect x="600" y="482" width="60" height="6" rx="3"/><rect x="720" y="482" width="60" height="6" rx="3"/><rect x="840" y="482" width="60" height="6" rx="3"/><rect x="960" y="482" width="60" height="6" rx="3"/><rect x="1080" y="482" width="60" height="6" rx="3"/><rect x="1200" y="482" width="60" height="6" rx="3"/><rect x="1320" y="482" width="60" height="6" rx="3"/><rect x="1440" y="482" width="60" height="6" rx="3"/><rect x="1560" y="482" width="60" height="6" rx="3"/><rect x="1680" y="482" width="60" height="6" rx="3"/><rect x="1800" y="482" width="60" height="6" rx="3"/><rect x="1920" y="482" width="60" height="6" rx="3"/><rect x="2040" y="482" width="60" height="6" rx="3"/><rect x="2160" y="482" width="60" height="6" rx="3"/><rect x="2280" y="482" width="60" height="6" rx="3"/></g>

  <!-- house -->
  <g class="hcb-house">
    <ellipse cx="740" cy="432" rx="150" ry="12" fill="#000" opacity=".25"/>
    <path d="M590 236 L740 120 L890 236 Z" fill="#F97316"/>
    <path d="M590 236 L740 120 L890 236" fill="none" stroke="#DCECF2" stroke-width="6" stroke-linejoin="round"/>
    <rect x="610" y="236" width="260" height="190" fill="#E0F2FE"/>
    <rect x="610" y="236" width="260" height="190" fill="#FF6900" opacity=".08"/>
    <rect class="hcb-window" x="640" y="290" width="70" height="60" rx="6" fill="#164A58" stroke="#FF6900" stroke-width="5"/>
    <path d="M675 290 V350 M640 320 H710" stroke="#FF6900" stroke-width="4"/>
    <rect x="790" y="320" width="54" height="106" rx="6" fill="#0F4C5C"/><circle cx="832" cy="376" r="4" fill="#ffd88a"/>
    <!-- clock -->
    <circle cx="758" cy="190" r="30" fill="#fff" stroke="#FF6900" stroke-width="6"/>
    <g stroke="#FF6900" stroke-width="3" stroke-linecap="round">
      <path d="M758 166 v5 M758 209 v5 M734 190 h5 M777 190 h5"/>
      <line class="hcb-hand-s" x1="758" y1="190" x2="758" y2="177"/>
      <line class="hcb-hand" x1="758" y1="190" x2="758" y2="168" stroke-width="2.4"/>
    </g>
    <circle cx="758" cy="190" r="3" fill="#FF6900"/>
    <!-- done badge -->
    <g class="hcb-badge"><circle cx="858" cy="150" r="22" fill="#22c55e"/><path class="hcb-check" d="M847 151 l8 8 l14 -16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
  </g>

  <!-- van -->
  <g class="hcb-van" id="hcbVan">
    <path class="hcb-beam" d="M388 372 L560 330 L560 430 Z" fill="url(#hcbBeam)"/>
    <ellipse cx="230" cy="436" rx="140" ry="9" fill="#000" opacity=".35"/>
    <!-- speed lines -->
    <g stroke="#DCECF2" stroke-width="4" stroke-linecap="round">
      <line class="hcb-speed" x1="60" y1="330" x2="30" y2="330"/><line class="hcb-speed" x1="50" y1="360" x2="14" y2="360"/><line class="hcb-speed" x1="70" y1="392" x2="40" y2="392"/>
    </g>
    <!-- exhaust -->
    <g fill="#E0F2FE"><circle class="hcb-puff" cx="82" cy="410" r="9"/><circle class="hcb-puff" cx="82" cy="410" r="9"/><circle class="hcb-puff" cx="82" cy="410" r="9"/></g>

    <g class="hcb-body">
      <!-- cargo box -->
      <path d="M92 300 q0-22 22-22 H282 V410 H92 Z" fill="url(#hcbVan)"/>
      <rect x="92" y="392" width="190" height="18" fill="#0F4C5C" opacity=".55"/>
      <path d="M92 346 H282" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>
      <!-- logo badge -->
      <!--LOGO-->
      <text x="196" y="322" fill="#fff" font-family="system-ui,sans-serif" font-weight="800" font-size="20">Rabbit</text>
      <text x="196" y="340" fill="#E0F2FE" font-family="system-ui,sans-serif" font-weight="700" font-size="11" letter-spacing="3">SERVICE</text>
      <!-- roof rack with ladder + toolbox -->
      <g stroke="#DCECF2" stroke-width="4" stroke-linecap="round"><path d="M110 270 H270"/><path d="M122 270 v8 M258 270 v8"/></g>
      <g stroke="#ffd88a" stroke-width="3"><path d="M130 262 H250 M130 254 H250"/><path d="M150 254 v8 M180 254 v8 M210 254 v8 M240 254 v8"/></g>
      <!-- cab -->
      <path d="M282 278 H340 q22 0 36 20 l26 38 q8 12 8 26 V410 H282 Z" fill="url(#hcbVan)"/>
      <path d="M296 292 H338 q14 0 24 14 l18 28 H296 Z" fill="url(#hcbGlass)"/>
      <path d="M312 294 L292 334" stroke="#fff" stroke-opacity=".6" stroke-width="5"/>
      <rect x="296" y="352" width="26" height="5" rx="2.5" fill="#fff" opacity=".7"/>
      <!-- lights + bumper -->
      <rect x="392" y="360" width="16" height="16" rx="5" fill="#fff6c9"/>
      <rect class="hcb-brake" x="86" y="368" width="8" height="16" rx="3" fill="#ff4d6d"/>
      <path d="M380 404 H414 q4 0 4 4 v6 H380 Z" fill="#DCECF2"/>
      <rect x="82" y="406" width="20" height="8" rx="3" fill="#DCECF2"/>
    </g>

    <!-- wheels -->
    <g>
      <g transform="translate(166 412)"><circle r="30" fill="#0F4C5C"/><g class="hcb-wheel"><circle r="19" fill="#DCECF2"/><circle r="6" fill="#0F4C5C"/><path d="M0 -18V18M-18 0H18M-13 -13L13 13M13 -13L-13 13" stroke="#0F4C5C" stroke-width="3"/></g></g>
      <g transform="translate(350 412)"><circle r="30" fill="#0F4C5C"/><g class="hcb-wheel"><circle r="19" fill="#DCECF2"/><circle r="6" fill="#0F4C5C"/><path d="M0 -18V18M-18 0H18M-13 -13L13 13M13 -13L-13 13" stroke="#0F4C5C" stroke-width="3"/></g></g>
    </g>
  </g>
<text class="hcb-cap" x="480" y="526" text-anchor="middle" fill="#fff" font-weight="800" font-size="30" style="font-family:inherit">মাত্র ২ ঘণ্টায় আপনার দরজায় দক্ষ মিস্ত্রি</text></svg>
`;

type Props = { logoSrc?: string; className?: string };

export default function HeroCarBackground({ logoSrc = "/images/logo-icon-orange.png", className = "" }: Props) {
  const logo = logoSrc
    ? `<rect x="126" y="298" width="52" height="52" rx="14" fill="#fff"/><image href="${logoSrc}" x="129" y="301" width="46" height="46" preserveAspectRatio="xMidYMid slice" clip-path="inset(0 round 11px)"/>`
    : LOGO_FALLBACK;
  const scene = SCENE_RAW.replace("<!--LOGO-->", logo).replace(
    'preserveAspectRatio="xMidYMax meet"',
    'preserveAspectRatio="xMaxYMax meet"'
  );
  return (
    <div className={`hcb-root ${className}`} aria-hidden="true">
      <div className="hcb-box" dangerouslySetInnerHTML={{ __html: scene }} />
    </div>
  );
}
