/* =====================================================================
   MANNORR proposal packages: shared by /proposal (the PDF) and the
   Work With Me form (budget options). Edit prices and wording here.
   {c} is replaced with the client's brand name.
   ===================================================================== */
/* Where the client is based → which currency they see. */
var CURRENCY = { 'Nigeria': 'NGN', 'United Kingdom': 'GBP', 'Europe': 'EUR' };   // everything else: USD
var SYMBOL = { NGN: '₦', GBP: '£', EUR: '€', USD: '$' };

var SERVICES = {
  brand: {
    name: 'Brand identity',
    stages: [['A new brand, no logo yet', 'Since {c} is starting from a blank page, we build the look, story and voice together from day one.'], ['A rebrand of an existing brand', 'Since {c} already has a brand, we start by looking at what to keep and what is holding it back, then rebuild from there.'], ['A refresh: keep the logo, fix the rest', 'Since {c} wants to keep its logo, the work focuses on everything around it: colour, type, layouts and how the brand shows up.']],
    headline: 'A brand built from the ground up',
    lead: 'I will build the {c} brand from the ground up, in one of three packages{range}.',
    context: 'Each package covers strategy, the visual identity and the assets to launch it. The top package adds a website, or a revision of the current site if {c} already has one.',
    pkgTitle: 'Three ways to build the brand',
    pkgNote: 'Each package includes everything in the one before it. All three start with strategy, so the design has a reason behind it.',
    needs: ['Existing logos, photos, videos and the current website and social links', 'A short list of brands {c} admires, and its main competitors'],
    steps: [['Discovery', 'A call and a short questionnaire on the business, the audience, the services and the competition.'],
            ['Strategy', 'Positioning, personality and voice, agreed in writing before design starts.'],
            ['Identity design', 'Two logo directions, then colour, type and graphic elements built around the one you choose.'],
            ['Application', 'The identity applied to the assets in your package: print, social and web.'],
            ['Handover', 'Organised final files, guidelines, and a walkthrough with your team.']],
    packages: [
      { name: 'Essential', price: { NGN: 350000, GBP: 800, EUR: 950, USD: 1000 }, revisions: '2 rounds', time: '3 weeks',
        tag: 'A complete core identity for launching with confidence.',
        items: ['Discovery call and brand questionnaire', 'Brand positioning one-pager: who {c} serves, what it stands for, how it speaks',
                'Logo suite: primary, secondary, icon mark and wordmark, from two initial directions', 'Colour palette and typography',
                "Brand guide (12 pages): logo use, colour, type, do's and don'ts", 'Stationery: business card, letterhead and email signature',
                'Social starter kit: profile picture, banners and 3 post templates', 'Final files in AI, SVG, PNG and PDF'] },
      { name: 'Studio', rec: true, price: { NGN: 550000, GBP: 1900, EUR: 2200, USD: 2400 }, revisions: '3 rounds', time: '5 weeks',
        tag: 'The full system, so {c} looks the same everywhere. Everything in Essential, plus:',
        items: ['90-minute brand strategy session with your team', 'Brand architecture for sub-brands and services', 'Full brand guidelines (30+ pages)',
                'Graphic system: patterns, frames and layout rules', 'Extended social kit: 12 templates for posts, stories and covers',
                'Collateral: rate card, invoice, quote and presentation templates', 'Signage and merch designs: wall logo, T-shirt, cap and tote',
                'Animated logo sting (5 seconds) for videos'] },
      { name: 'Signature', price: { NGN: 800000, GBP: 3600, EUR: 4200, USD: 4500 }, revisions: '4 rounds', time: '8 weeks',
        tag: 'The brand, launched and online. Everything in Studio, plus:',
        items: ['A new 5-page website, or a full revision of the current one', 'Enquiry or booking form, with every submission saved to a Google Sheet you own',
                'Mobile-ready build, basic SEO and Google Business Profile setup', 'Company profile deck (10 to 12 slides) for partners and clients',
                'Launch pack: a reveal video and 6 launch posts', 'Domain and hosting setup support', '30 days of support after launch'] }
    ]
  },
  visual: {
    name: 'Graphic & visual design',
    stages: [['One campaign or event', 'Since this is for one campaign, everything is designed from a single key visual so the whole set feels like one message.'], ['Regular social media content', 'Since {c} needs content every week, the focus is a system of templates and formats that keeps every post on brand.'], ['Print and event materials', 'Since this is mostly print, every file is set up press-ready, with the right sizes, bleed and colour for your printer.'], ['A mix of everything', 'Since {c} needs a bit of everything, we start with one strong visual direction and carry it across print, social and screens.']],
    headline: 'Design that keeps up with you',
    lead: 'I will design the visuals {c} needs to show up well, in one of three packages{range}.',
    context: 'Every package starts from your brand, so each flyer, post and banner looks like it came from the same place. The top package makes me your ongoing design partner.',
    pkgTitle: 'Three ways to show up well',
    pkgNote: 'Start with one campaign, build a system your team can reuse, or hand the design over to me every month.',
    needs: ['Your logo, brand colours and fonts', 'Photos and copy for each design, or a note on what it should say'],
    steps: [['Brief', 'A short call on the message, the audience, the dates and where each design will live.'],
            ['Direction', 'One key visual and layout direction, agreed before the full set is made.'],
            ['Design', 'Every piece in your package designed from that direction, sized for each channel.'],
            ['Review', 'Feedback rounds on the full set, so changes are made once and everywhere.'],
            ['Handover', 'Final files named and organised, with editable templates where your package includes them.']],
    packages: [
      { name: 'Campaign', price: { NGN: 250000, GBP: 750, EUR: 900, USD: 950 }, revisions: '2 rounds', time: '2 weeks',
        tag: 'One campaign, designed end to end.',
        items: ['Brief call to agree the message, audience and dates', 'Key visual for the campaign', '10 adapted designs: flyers, posts, stories and banners',
                'Print-ready files for one printed piece', 'Headline and caption suggestions for each post', 'Final files in PNG, JPG and PDF'] },
      { name: 'Visual system', rec: true, price: { NGN: 450000, GBP: 1900, EUR: 2200, USD: 2400 }, revisions: '3 rounds', time: '4 weeks',
        tag: 'Templates your team can reuse, so every post stays on brand. Everything in Campaign, plus:',
        items: ['Visual audit of your current posts and print', 'Content pillars, with a layout for each', '20 editable templates in Canva or Photoshop',
                'Photo and graphic style guide', 'Event, announcement and quote formats', 'Handover session to train your team'] },
      { name: 'Design partner', per: 'month', price: { NGN: 300000, GBP: 1000, EUR: 1200, USD: 1300 }, revisions: 'Within scope', time: 'Monthly',
        tag: 'Ongoing design, every month. Everything in Visual system, plus:',
        items: ['Up to 20 designs each month', 'One-week turnaround on each monthly batch', 'Monthly planning call and content calendar',
                'Print and event design included', 'Priority booking for campaigns and launches', 'Minimum 3 months, billed monthly'] }
    ]
  },
  strategy: {
    name: 'Brand strategy',
    stages: [['Starting a new brand', 'Since {c} is new, the strategy sets the foundation: who you serve, what you stand for and how you sound, before anything is designed.'], ['Repositioning an existing brand', 'Since {c} is repositioning, we look hard at where it stands today and decide clearly where it should move.'], ['Preparing a launch', 'Since {c} is preparing a launch, the strategy ends in a clear message and a plan for how to take it to market.']],
    headline: 'Clarity before creativity',
    lead: 'I will help {c} get clear on what it stands for and how to say it, in one of three packages{range}.',
    context: 'Strategy is the part most brands skip. It decides who you serve, why they should choose you and what you say, so every design and post after it has a reason.',
    pkgTitle: 'Three ways to get clear',
    pkgNote: 'A focused session, a full brand foundation, or the foundation plus a plan to take it to market.',
    needs: ['Time with the founder or leadership for the workshop', 'Any existing research, reviews or customer feedback'],
    steps: [['Discovery', 'A questionnaire and a call on the business, the audience and where you want to go.'],
            ['Research', 'The market, your audience and your competitors, so the strategy rests on evidence.'],
            ['Workshop', 'A working session to test positioning and messages with you before anything is written up.'],
            ['Strategy', 'Positioning, audience, messaging and voice, written up in one clear document.'],
            ['Handover', 'A walkthrough with your team, so everyone can use the strategy from day one.']],
    packages: [
      { name: 'Strategy session', price: { NGN: 150000, GBP: 350, EUR: 400, USD: 450 }, revisions: '1 round', time: '1 week',
        tag: 'One focused session to sharpen the direction.',
        items: ['Pre-session questionnaire', '2-hour strategy workshop, online or in person', 'Positioning: who you serve and why they should choose you',
                'Audience snapshot and your top 3 messages', 'Written summary with clear next steps'] },
      { name: 'Brand strategy', rec: true, price: { NGN: 400000, GBP: 1300, EUR: 1500, USD: 1600 }, revisions: '2 rounds', time: '3 weeks',
        tag: 'The full foundation for the brand. Everything in the session, plus:',
        items: ['Research: market, audience and 5 competitors', 'Positioning statement and brand promise', 'Audience profiles (up to 3)',
                'Messaging framework: tagline, key messages and elevator pitch', 'Brand story and personality', "Voice and tone guide with do's and don'ts",
                'Strategy document (20+ pages)'] },
      { name: 'Strategy and roadmap', price: { NGN: 650000, GBP: 2200, EUR: 2600, USD: 2800 }, revisions: '3 rounds', time: '5 weeks',
        tag: 'The foundation, plus the plan to take it to market. Everything in Brand strategy, plus:',
        items: ['90-day marketing roadmap', 'Content pillars and a monthly content plan', 'Channel plan: where to show up and how often',
                'Launch or relaunch plan', 'KPIs to track, with a simple tracker', '2 follow-up calls in the first 90 days'] }
    ]
  },
  growth: {
    name: 'Business development',
    stages: [['Just starting to sell', 'Since {c} is early, the focus is a clear offer and a simple, repeatable way to win the first clients.'], ['Growing, but sales are inconsistent', 'Since sales come and go, the focus is a steady pipeline: the right clients, the right price and a follow-up process that holds.'], ['Ready to scale', 'Since {c} is ready to scale, the focus is partnerships, pricing and systems that let the business grow without you doing everything.']],
    headline: 'A clear plan to grow',
    lead: 'I will help {c} find and win more of the right clients, in one of three packages{range}.',
    context: 'Growth comes from a clear offer, the right price and a simple way to sell it. Each package looks at all three and ends in actions, not a report that sits in a drawer.',
    pkgTitle: 'Three ways to grow',
    pkgNote: 'An honest audit, a complete growth plan, or the plan with me beside you while it runs.',
    needs: ['Your current prices, offers and recent sales numbers', 'Time with whoever handles sales and enquiries'],
    steps: [['Discovery', 'A call and a questionnaire on the business, your clients, your numbers and your goals.'],
            ['Audit', 'Your offer, pricing, channels and sales process, compared with the market.'],
            ['Plan', 'The changes that will move the numbers, in order of impact.'],
            ['Tools', 'The scripts, templates and trackers your team needs to carry the plan out.'],
            ['Review', 'A walkthrough of the plan, and check-ins on the results where your package includes them.']],
    packages: [
      { name: 'Growth audit', price: { NGN: 200000, GBP: 500, EUR: 600, USD: 650 }, revisions: '1 round', time: '2 weeks',
        tag: 'A clear look at what is working and what is not.',
        items: ['Discovery call and business questionnaire', 'Review of your offer, pricing, channels and sales process', 'Competitor and market snapshot',
                'Written report with the top 10 actions', '1-hour call to walk through the findings'] },
      { name: 'Growth plan', rec: true, price: { NGN: 500000, GBP: 1500, EUR: 1800, USD: 2000 }, revisions: '2 rounds', time: '4 weeks',
        tag: 'A complete plan to win more of the right clients. Everything in the audit, plus:',
        items: ['Ideal client profile', 'Offer design and package structure', 'Pricing recommendation', 'Sales process, scripts and follow-up templates',
                'Proposal and pitch deck template', 'Partnership and outreach strategy', '90-day growth plan'] },
      { name: 'Growth partner', price: { NGN: 900000, GBP: 3000, EUR: 3500, USD: 3800 }, revisions: 'Ongoing', time: '3 months',
        tag: 'The plan, plus me beside you while it runs. Everything in Growth plan, plus:',
        items: ['Monthly strategy session for 3 months', 'Outreach and partnership introductions where I can', 'KPI tracker and a monthly review',
                'Pitch and proposal reviews before they go out', 'WhatsApp support between sessions'] }
    ]
  }
};
var ORDER = ['strategy', 'brand', 'visual', 'growth'];

/* "₦250k", "₦1.5m", "£1,900": used for budget options and to match them back to a package */
function fmtK(n, cur) {
  var s = SYMBOL[cur];
  if (cur === 'NGN') return n >= 1e6 ? s + (n / 1e6).toFixed(n % 1e6 ? 1 : 0) + 'm' : s + Math.round(n / 1000) + 'k';
  return s + Number(n).toLocaleString('en-US');
}
/* Budget options for one service in one currency, one per package. */
function budgetOptions(key, cur) {
  return SERVICES[key].packages.map(function (p) {
    return p.per ? fmtK(p.price[cur], cur) + ' a ' + p.per + ', ongoing' : 'Around ' + fmtK(p.price[cur], cur);
  });
}
