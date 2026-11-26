// Content + palette for each blog post. Edit here and re-run render.js.
// title uses <em> for the italic second line.
function pearls() {
  let s = '';
  const n = 15;
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * (18 + (144 * i) / (n - 1))) / 180;
    const x = 120 + 78 * Math.cos(a), y = 70 + 78 * Math.sin(a);
    if (i === 7) continue;
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7.5" class="pf"/>`;
  }
  s += `<line x1="120" y1="148" x2="120" y2="160"/><circle cx="120" cy="174" r="13" class="af"/>`;
  s += `<circle cx="120" cy="174" r="13"/>`;
  return s;
}

const M = {
  tee: `<path d="M84 58 L102 48 Q120 62 138 48 L156 58 L188 86 L168 108 L154 97 L154 196 L86 196 L86 97 L72 108 L52 86 Z" class="pf"/>
        <path d="M102 48 Q120 74 138 48"/>
        <circle cx="120" cy="124" r="17" class="af"/>
        <path d="M156 58 L176 36"/><rect x="170" y="18" width="22" height="30" rx="3" transform="rotate(38 181 33)" class="pf"/>
        <circle cx="177" cy="27" r="2.4"/>`,
  coat: `<path d="M120 52 V40 a10 10 0 1 1 10 -10"/>
         <path d="M120 52 L52 86 H188 Z"/>
         <path d="M78 96 Q120 84 162 96 L176 204 H64 Z" class="pf"/>
         <path d="M104 92 L120 142 L136 92"/>
         <line x1="120" y1="142" x2="120" y2="204"/>
         <line x1="70" y1="156" x2="170" y2="156" class="as" stroke-width="5"/>
         <circle cx="110" cy="172" r="2.6"/><circle cx="110" cy="188" r="2.6"/>`,
  rings: `<circle cx="98" cy="122" r="46"/><circle cx="142" cy="122" r="46" class="as" stroke-width="3"/>
          <path d="M178 58 l4 -11 l4 11 l11 4 l-11 4 l-4 11 l-4 -11 l-11 -4 z" class="af"/>
          <circle cx="66" cy="66" r="3" class="af"/>`,
  serum: `<rect x="106" y="40" width="28" height="50" rx="14" class="af"/>
          <rect x="102" y="88" width="36" height="20" rx="3" class="pf"/>
          <rect x="84" y="108" width="72" height="96" rx="14" class="pf"/>
          <line x1="98" y1="144" x2="142" y2="144"/><line x1="104" y1="156" x2="136" y2="156"/>
          <path d="M186 132 q-12 16 -12 26 a12 12 0 0 0 24 0 q0 -10 -12 -26 z" class="af"/>
          <path d="M58 92 l4 -10 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 z" class="af"/>`,
  tote: `<path d="M86 108 q0 -46 26 -46 q26 0 26 46"/>
         <path d="M56 108 H168 L160 204 H64 Z" class="pf"/>
         <path d="M112 140 l6 12 l13 2 l-10 9 l3 13 l-12 -7 l-12 7 l3 -13 l-10 -9 l13 -2 z" class="af"/>
         <rect x="160" y="140" width="46" height="64" rx="6" class="pf"/>
         <path d="M206 154 q20 0 20 18 q0 18 -20 18"/>
         <path d="M174 126 q-6 -8 0 -16 M190 126 q-6 -8 0 -16"/>`,
  living: `<path d="M50 206 V104 A70 70 0 0 1 190 104 V206"/>
           <line x1="120" y1="40" x2="120" y2="206" opacity=".35"/><line x1="50" y1="124" x2="190" y2="124" opacity=".35"/>
           <circle cx="150" cy="86" r="16" class="af"/>
           <path d="M72 206 V170 q0 -18 18 -18 H136 q18 0 18 18 V206" class="pf"/>
           <rect x="64" y="176" width="16" height="26" rx="6" class="pf"/><rect x="146" y="176" width="16" height="26" rx="6" class="pf"/>
           <line x1="40" y1="206" x2="214" y2="206"/>
           <line x1="198" y1="206" x2="198" y2="120"/><path d="M182 120 H214 L206 98 H190 Z" class="af"/>`,
  envelope: `<rect x="68" y="56" width="104" height="90" rx="3" class="pf"/>
             <line x1="84" y1="76" x2="156" y2="76"/><line x1="84" y1="90" x2="146" y2="90"/><line x1="84" y1="104" x2="152" y2="104"/>
             <rect x="48" y="104" width="144" height="98" rx="4" class="pf"/>
             <path d="M48 108 L120 160 L192 108"/>
             <circle cx="120" cy="160" r="11" class="af"/>
             <path d="M196 64 q-14 -4 -16 -18 q14 2 16 18 z M196 64 q4 -14 18 -14 q-2 14 -18 14 z" class="af"/>`,
  pearls: pearls(),
  coupe: `<path d="M70 82 Q120 146 170 82 Z" class="pf"/>
          <path d="M80 94 Q120 136 160 94 Z" class="af"/>
          <line x1="120" y1="116" x2="120" y2="188"/><ellipse cx="120" cy="192" rx="32" ry="6" class="pf"/>
          <circle cx="112" cy="70" r="3"/><circle cx="124" cy="56" r="2.4"/><circle cx="116" cy="40" r="2"/>
          <path d="M182 50 l4 -12 l4 12 l12 4 l-12 4 l-4 12 l-4 -12 l-12 -4 z" class="af"/>
          <path d="M52 140 l3 -8 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 z" class="af"/>`,
  laptop: `<rect x="58" y="62" width="124" height="88" rx="6" class="pf"/>
           <path d="M40 160 H200 L190 176 H50 Z" class="pf"/>
           <polyline points="72,134 96,118 116,126 140,98 166,80" class="as" stroke-width="3.5"/>
           <path d="M154 78 L168 78 L166 92" class="as" stroke-width="3.5"/>
           <circle cx="208" cy="116" r="11" class="af"/><circle cx="204" cy="94" r="8" class="af"/>`,
};

module.exports = [
  { slug: 'print-on-demand-for-beginners', motif: M.tee,
    kicker: 'Print on Demand · Beginner’s Guide',
    title: 'Print on demand for beginners: <em>start a shop that lasts</em>',
    sub: 'A calm, step-by-step guide to building a print-on-demand business that keeps selling.',
    pal: { bg: '#EFE6D8', panel: '#E4D6C1', ink: '#2B2620', muted: '#6E6256', accent: '#B5653A', line: '#C9B8A0' },
    tips: [
      ['Pick a niche you understand', 'Serve one specific audience, not everyone.'],
      ['Order samples first', 'Check print quality before your customers do.'],
      ['Price for real profit', 'Count base cost, fees, shipping and your time.'],
      ['Launch with a small range', 'Ten strong designs beat a hundred rushed ones.'],
      ['Build an audience you own', 'An email list outlasts any algorithm change.'],
    ] },
  { slug: 'timeless-fashion', motif: M.coat,
    kicker: 'Style · The Timeless Wardrobe',
    title: 'Timeless fashion: <em>pieces that outlast the season</em>',
    sub: 'How to build a wardrobe of quality pieces you’ll wear for years, not weeks.',
    pal: { bg: '#F3EEE6', panel: '#E7DECF', ink: '#1E2433', muted: '#5C6270', accent: '#A8814F', line: '#CFC3AE' },
    tips: [
      ['Invest in good fabric', 'Wool, cotton, linen and silk age gracefully.'],
      ['Build on a neutral base', 'Navy, camel, ivory and grey mix with ease.'],
      ['Prioritise fit', 'Tailoring makes a modest piece look made for you.'],
      ['Buy fewer, better', 'Cost per wear matters more than the price tag.'],
      ['Care for what you own', 'Brush, steam, store well and repair early.'],
    ] },
  { slug: 'affiliate-marketing-explained-honestly', motif: M.rings, dark: true,
    kicker: 'Affiliate Marketing · The Honest Guide',
    title: 'Affiliate marketing, <em>explained honestly</em>',
    sub: 'What it is, how it pays, and what nobody tells you before you start.',
    pal: { bg: '#1F2B26', panel: '#2A3832', ink: '#EFE8DA', muted: '#B4B3A4', accent: '#C9AA6E', line: '#46564E' },
    tips: [
      ['How it works', 'You earn a commission when a reader buys via your link.'],
      ['Disclose clearly', 'Tell readers about affiliate links, every time.'],
      ['Recommend what you’d use', 'Trust is the asset; commissions follow it.'],
      ['Expect slow growth', 'Income usually builds over months, not weeks.'],
      ['Diversify programmes', 'Never rely on a single merchant or network.'],
    ] },
  { slug: 'luxury-skincare-routine', motif: M.serum,
    kicker: 'Beauty · The Skincare Ritual',
    title: 'Building a considered <em>luxury skincare routine</em>',
    sub: 'A thoughtful, step-by-step routine built on fewer, better products.',
    pal: { bg: '#F2E4DE', panel: '#E8D2C9', ink: '#3A2A2E', muted: '#7A6266', accent: '#B47A68', line: '#D8BCB2' },
    tips: [
      ['Cleanse gently', 'A balanced cleanser keeps your skin barrier happy.'],
      ['Treat with purpose', 'Choose one or two actives for your main concern.'],
      ['Moisturise well', 'Hydration helps every other step work better.'],
      ['Never skip SPF', 'Daily sunscreen protects everything else you do.'],
      ['Make it a ritual', 'Unhurried, consistent care is the real luxury.'],
    ] },
  { slug: 'designing-print-on-demand-products', motif: M.tote,
    kicker: 'Print on Demand · Product Design',
    title: 'Designing <span style="white-space:nowrap">print-on-demand</span> <em>products people keep</em>',
    sub: 'How to create designs that customers use, love and come back to reorder.',
    pal: { bg: '#E2E6DA', panel: '#D3D9C7', ink: '#23291F', muted: '#5D6556', accent: '#7A8450', line: '#B9C1AB' },
    tips: [
      ['Design for a real moment', 'Solve a need or mark a meaningful occasion.'],
      ['Keep it simple', 'Clean, legible designs outlive passing trends.'],
      ['Choose quality blanks', 'A soft tee or sturdy mug earns daily use.'],
      ['Test at real size', 'Check legibility on the product, not the screen.'],
      ['Listen to feedback', 'Reviews and returns show what to refine.'],
    ] },
  { slug: 'modern-luxury-living', motif: M.living, dark: true,
    kicker: 'Home · Modern Living',
    title: 'Modern luxury living, <em>made everyday</em>',
    sub: 'Simple ways to bring calm, quality and quiet luxury into everyday life.',
    pal: { bg: '#232120', panel: '#302D2B', ink: '#EDE6DB', muted: '#ADA59A', accent: '#BE9A5C', line: '#4A4541' },
    tips: [
      ['Edit before you add', 'Clear surfaces make a room feel calm and costly.'],
      ['Layer natural textures', 'Linen, wool, stone and wood add quiet depth.'],
      ['Light in layers', 'Lamps and warm bulbs, not one harsh overhead.'],
      ['Upgrade daily touchpoints', 'Good sheets, soft towels, a beautiful mug.'],
      ['Bring in living things', 'Flowers, plants and scent make a home feel cared for.'],
    ] },
  { slug: 'affiliate-marketing-without-social-media', motif: M.envelope,
    kicker: 'Affiliate Marketing · The Complete Guide',
    title: 'Affiliate marketing without social media: <em>a calm, complete guide</em>',
    sub: 'Build steady affiliate income with a blog, search and email — no feeds required.',
    pal: { bg: '#E9E6DF', panel: '#DCD8CE', ink: '#2A2F35', muted: '#646A70', accent: '#4F7472', line: '#C4BFB3' },
    tips: [
      ['Start a focused blog', 'Answer the specific questions readers search for.'],
      ['Learn the basics of SEO', 'Search traffic compounds quietly over time.'],
      ['Build an email list', 'Your own channel, free from algorithms.'],
      ['Write genuinely helpful reviews', 'Honest comparisons convert better than hype.'],
      ['Publish on a steady rhythm', 'Consistency beats bursts of effort.'],
    ] },
  { slug: 'look-expensive-on-a-budget', motif: M.pearls,
    kicker: 'Style · Quiet Luxury',
    title: 'How to look expensive on a budget: <em>a quiet luxury guide</em>',
    sub: 'Polished, refined style through fit, fabric and detail — not price tags.',
    pal: { bg: '#F1EBE1', panel: '#E5DACA', ink: '#2E2420', muted: '#6C5F57', accent: '#B08D57', line: '#D1C3AE' },
    tips: [
      ['Keep a tight palette', 'Neutrals look cohesive and considered.'],
      ['Tailor what you own', 'A small alteration transforms the fit.'],
      ['Mind the details', 'Pressed clothes, clean shoes, groomed nails.'],
      ['Shop secondhand quality', 'Find natural fibres and good makers for less.'],
      ['Skip the loud logos', 'Let the quality speak quietly for itself.'],
    ] },
  { slug: 'creating-a-luxury-lifestyle', motif: M.coupe, dark: true,
    kicker: 'Lifestyle · Living Well',
    title: 'Creating a <em>Luxury Lifestyle</em>',
    sub: 'Intentional habits and choices for a life that feels rich every day.',
    pal: { bg: '#3A1F24', panel: '#48282E', ink: '#F0E3CF', muted: '#C7B2A4', accent: '#D1AE70', line: '#5E3C42' },
    tips: [
      ['Define luxury for yourself', 'Time, calm, health and beauty — on your terms.'],
      ['Protect your time', 'The rarest luxury is an unhurried day.'],
      ['Curate your space', 'Keep only what is useful or beautiful.'],
      ['Invest in experiences', 'Memories hold value long after purchases fade.'],
      ['Spend with intention', 'Buy less, choose well and enjoy it fully.'],
    ] },
  { slug: 'beginners-guide-to-online-incomes', motif: M.laptop, dark: true,
    kicker: 'Online Income · Beginner’s Guide',
    title: 'A Beginner’s Guide to <em>Building Online Incomes</em>',
    sub: 'A clear, realistic starting point for earning your first income online.',
    pal: { bg: '#1B2230', panel: '#252E3E', ink: '#EEE7DA', muted: '#A9AEB8', accent: '#C9AC72', line: '#3A4456' },
    tips: [
      ['Start with one model', 'Blogging, POD, affiliate or freelancing — pick one.'],
      ['Use skills you already have', 'Your knowledge is the fastest starting point.'],
      ['Expect a slow start', 'Early months build the base for later income.'],
      ['Reinvest wisely', 'Put early earnings into tools and learning.'],
      ['Diversify over time', 'Add new streams once the first one works.'],
    ] },
];
