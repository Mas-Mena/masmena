// Content for the service pages and case studies.
// Page titles, descriptions and URLs live in routes.json (the prerender script reads them too).
import routes from './routes.json';

export type Img = { src: string; alt: string; w: number; h: number };
export type Faq = { q: string; a: string };

export interface ServicePage {
  slug: string;
  name: string;
  h1: string;
  intro: string[];
  image: Img;
  included: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  forWho: string[];
  related: string[]; // case study slugs
  faqs: Faq[];
  /** Longer sections under the intro. Text may hold [label](/path) links. */
  details?: { h2: string; body: string[]; list?: string[] }[];
}

export interface CaseStudy {
  slug: string;
  name: string;
  h1: string;
  sector: string;
  services: string[]; // service slugs
  summary: string;
  image: Img;
  gallery: Img[];
  brief: string[];
  work: { title: string; text: string }[];
  quote: string;
  video?: { src: string; poster: string; label: string };
  /** How the project was approached. Text may hold [label](/path) links. */
  approach?: string[];
  /** What was handed over to the client. */
  deliverables?: string[];
  /** Measured results. Only real, client-approved figures go here; the section is hidden when empty. */
  results?: { value: string; label: string }[];
  /** What other brands can take from this project. */
  lessons?: string[];
  faqs?: Faq[];
}

const P = 'images/pages/';
const meta = (slug: string) =>
  [...routes.services, ...routes.caseStudies].find((r) => r.slug === slug)!;

export const SERVICES: ServicePage[] = [
  {
    slug: 'influencer-marketing-jordan',
    name: meta('influencer-marketing-jordan').name,
    h1: 'Influencer marketing agency in Jordan and the GCC',
    intro: [
      'MAS MENA plans and runs influencer and creator campaigns for brands in Jordan, Saudi Arabia, the UAE and the rest of the GCC. We find creators whose audience matches your buyers, brief them in Arabic or English, approve the content with you and report on what each post delivered.',
      'Campaigns run alongside our own content production and social media teams, so creator posts, brand posts and paid boosts work from the same plan instead of three separate ones.',
    ],
    image: { src: P + 'MOG-design.webp', alt: 'Models in MOG streetwear for a fashion campaign by MAS MENA', w: 1200, h: 675 },
    included: [
      { title: 'Influencer marketing', text: 'Shortlists of creators matched to your audience, market and budget, from large accounts to micro-influencers with strong local followings.' },
      { title: 'Creator partnerships', text: 'Longer-term ambassador and partnership deals for brands that want the same faces across several launches.' },
      { title: 'Affiliate marketing', text: 'Discount codes and tracked links so each creator’s sales can be counted, not guessed.' },
      { title: 'Campaign strategy and management', text: 'Briefs, timelines, contracts, content approval and posting schedules, handled by one account manager.' },
      { title: 'Performance tracking and reporting', text: 'Reach, engagement, clicks and sales per creator, in one report at the end of each campaign or month.' },
    ],
    steps: [
      { title: 'Brief and goals', text: 'We agree what the campaign is for (awareness, a launch, sales) and the numbers we will judge it by.' },
      { title: 'Creator shortlist', text: 'We propose creators with their audience data and past brand work, and you choose who goes ahead.' },
      { title: 'Content and approval', text: 'Creators get a clear brief in their own dialect; you approve every post before it goes live.' },
      { title: 'Report and next round', text: 'We report results per creator and keep the ones who performed for the next campaign.' },
    ],
    forWho: ['Food and drink brands launching new products', 'Beauty and healthcare brands that need trusted voices', 'Fashion and e-commerce brands selling online', 'International brands entering Jordan or the GCC'],
    related: ['case-study-mog', 'case-study-super-drink'],
    faqs: [
      { q: 'Which markets do your influencer campaigns cover?', a: 'Jordan and the GCC, including Saudi Arabia, the UAE, Qatar, Kuwait, Bahrain and Oman. We can run one market at a time or several in the same campaign.' },
      { q: 'Do you work with micro-influencers?', a: 'Yes. For many local brands, smaller creators with a loyal following bring more engagement and sales per dinar than one large account. We usually propose a mix.' },
      { q: 'How do you measure an influencer campaign?', a: 'We agree the KPIs before the campaign starts, then track reach, engagement, link clicks and sales through codes or tracked links for each creator.' },
      { q: 'Can influencer campaigns be part of a monthly plan?', a: 'Yes. Creator work can be added to any monthly plan or run as a separate campaign. Book a call and we will price it for your market and goals.' },
    ],
  },
  {
    slug: 'content-production-amman',
    name: meta('content-production-amman').name,
    h1: 'Video and photography production in Amman',
    intro: [
      'MAS MENA produces video and photography in-house in Amman: TV commercials, short-form videos for Reels and TikTok, 3D product videos, ASMR films and product, lifestyle and corporate photography.',
      'Our clients include drink and food brands such as Wild Tiger, Chupa Chups, Super Drink, Serene, Mr. King, Iced Chai Karak and Nesmet Watan. We plan, shoot, edit and deliver every format you need from one production.',
    ],
    image: { src: P + 'wild-tiger-tvc.webp', alt: 'A scene from the Wild Tiger TV commercial filmed by MAS MENA', w: 1400, h: 788 },
    included: [
      { title: 'Short-form video production', text: 'Reels, TikToks and stories made for how people watch on phones, with Arabic and English versions.' },
      { title: 'TV commercials and brand films', text: 'Concept, script, casting, shoot and edit for broadcast and online, like our Wild Tiger TV commercial.' },
      { title: '3D product videos', text: 'Animated product videos when a shoot can’t show what you need, like our Chupa Chups Sparkling video.' },
      { title: 'Product photography', text: 'Studio and styled shots of cans, bottles and packs for e-commerce, social media and print.' },
      { title: 'Lifestyle and commercial photography', text: 'Your product in use, with models and real locations, for campaigns and ads.' },
      { title: 'Corporate photography', text: 'Team portraits, offices and events for your website, LinkedIn and press.' },
    ],
    steps: [
      { title: 'Concept', text: 'We turn the brief into a concept, a shot list and, for video, a script or storyboard for you to approve.' },
      { title: 'Pre-production', text: 'Locations, props, talent, styling and schedule are fixed before the shoot day.' },
      { title: 'Shoot', text: 'Our crew shoots every format in one go: horizontal for TV and web, vertical for social.' },
      { title: 'Edit and deliver', text: 'Edited, colour-graded and retouched files, sized for each platform, with a round of revisions.' },
    ],
    forWho: ['FMCG brands launching or refreshing products', 'Restaurants and food brands', 'E-commerce stores that need product shots', 'Companies that need corporate photos and films'],
    related: ['case-study-wild-tiger', 'case-study-chupa-chups', 'case-study-super-drink'],
    faqs: [
      { q: 'Where do you shoot?', a: 'In Amman and across Jordan, in studio or on location. For GCC campaigns we can shoot in Jordan and deliver content made for each market.' },
      { q: 'Can one shoot cover social media and ads?', a: 'Yes. We plan shoots so the same day produces vertical videos for social, horizontal cuts for ads and stills for e-commerce and print.' },
      { q: 'Do you produce 3D product videos?', a: 'Yes. We made a 3D product video for Chupa Chups Sparkling drinks, and we use 3D when a product needs effects a real shoot can’t give.' },
      { q: 'Is content production included in your monthly plans?', a: 'Every monthly plan includes graphic design and posts, reels or TikToks. Larger shoots and commercials are quoted per project after a call.' },
    ],
  },
  {
    slug: 'social-media-agency-amman',
    name: meta('social-media-agency-amman').name,
    h1: 'Social media agency in Amman, Jordan',
    intro: [
      'MAS MENA runs social media for brands in Jordan and the GCC: the content plan, design, reels and TikToks, captions in Arabic and English, posting, replies and a monthly report.',
      'We write in Jordanian and Gulf dialects, follow regional trends and occasions such as Ramadan and national days, and plan content around what your audience actually engages with.',
    ],
    image: { src: P + 'POST7.webp', alt: 'A Chupa Chups Sparkling social media post designed by MAS MENA', w: 960, h: 1200 },
    included: [
      { title: 'Content planning and strategy', text: 'A monthly calendar built on your goals, your audience and what competitors already post.' },
      { title: 'Design and short video', text: 'Posts, carousels, reels and TikToks in your brand style, produced by our own designers and video team.' },
      { title: 'Copy in Arabic and English', text: 'Captions written for each platform and dialect, not translated word for word.' },
      { title: 'Community management', text: 'Replies to comments and messages, so followers get answers and leads reach you.' },
      { title: 'Moderation and customer interaction', text: 'Spam and negative comments handled with an agreed tone, and issues passed to your team fast.' },
      { title: 'Monthly reporting', text: 'Reach, engagement, follower growth and top posts, with what we will change next month.' },
    ],
    steps: [
      { title: 'Audit', text: 'We review your accounts, audience and competitors and set goals for the first three months.' },
      { title: 'Monthly plan', text: 'You get a content calendar to approve before anything is designed.' },
      { title: 'Create and post', text: 'We design, write and schedule the posts, then manage comments and messages.' },
      { title: 'Report and improve', text: 'A monthly report shows what worked, and the next plan builds on it.' },
    ],
    forWho: ['Brands that need a steady presence on Instagram, TikTok, Facebook and LinkedIn', 'Businesses with no in-house social media team', 'Brands entering Jordan or the GCC', 'Companies that need Arabic content done properly'],
    related: ['case-study-chupa-chups', 'case-study-super-drink'],
    details: [
      {
        h2: 'Social media management in Amman: what you get for 700 JOD a month',
        body: [
          'Most social media agencies in Amman price by the month, and the price mainly depends on how many posts and videos you need, whether copy is in Arabic, English or both, and whether replies, reporting and ads are included. Our plans are published so you can compare like for like:',
        ],
        list: [
          'Basic, 700 JOD a month: 15 posts, reels or TikToks, Arabic and English captions, design, hashtag and trend research, community management and a monthly report.',
          'Premium, 1,000 JOD a month: everything in Basic, 30 posts, reels or TikToks, a website of up to 8 pages with SEO setup, conversion tracking and an account manager.',
          'Ultimate, quoted per brief: paid media, creator campaigns across the GCC, e-commerce and TV, radio and outdoor planning.',
        ],
      },
      {
        h2: 'Which platforms matter in Jordan',
        body: [
          'Jordan had 7.21 million social media user identities in October 2026, 61.9% of the population, according to DataReportal. By ad reach, YouTube leads, followed by Facebook (5.45 million), Instagram (4.70 million), Snapchat (4.51 million), LinkedIn (2.60 million members) and TikTok (2.11 million adults). For most consumer brands that means Instagram and TikTok for content, Facebook for reach among older audiences and LinkedIn for B2B. The full breakdown is in our guide to [social media platforms in Jordan](/social-media-platforms-jordan).',
          'We write captions in a Jordanian voice for local audiences and in a Gulf voice when the same account also targets Saudi Arabia or the UAE. Our guide to [Arabic dialects in marketing](/arabic-content-dialects) explains how we choose.',
        ],
      },
      {
        h2: 'Why brands in Amman choose an agency over a freelancer',
        body: [
          'A freelancer can post for you. An agency gives you a designer, a copywriter, a video team and an account manager under one monthly fee, so the work continues when someone is on leave. Our designers, writers and video crew are all in-house in Amman, which is how we produce reels and photo shoots for brands such as [Chupa Chups](/case-study-chupa-chups) and [Super Drink](/case-study-super-drink) without outside suppliers.',
          'If you are comparing agencies, our list of [12 questions to ask a marketing agency in Amman](/how-to-choose-marketing-agency-amman) covers what to check before you sign.',
        ],
      },
    ],
    faqs: [
      { q: 'How much does social media management cost?', a: 'Our Basic plan starts at 700 JOD a month for 15 posts, reels or TikToks with copy in English and Arabic, design, community management and a monthly report. Premium is 1,000 JOD a month for 30 posts plus a website.' },
      { q: 'Which platforms do you manage?', a: 'Instagram, TikTok, Facebook and LinkedIn, depending on where your audience is.' },
      { q: 'Do you reply to comments and messages?', a: 'Yes. Community management is included in every plan, with an agreed tone and a route for passing leads and complaints to your team.' },
      { q: 'Do I approve posts before they go live?', a: 'Yes. You approve the monthly calendar and the designs before anything is published.' },
      { q: 'What should I look for in a social media agency in Amman?', a: 'Ask to see work for brands like yours, who will write your Arabic captions, what is included in the monthly fee, how results are reported and what the notice period is. Our 12-question checklist covers each point.' },
      { q: 'Do you manage social media for brands outside Jordan?', a: 'Yes. We manage accounts for brands targeting Saudi Arabia, the UAE and the rest of the GCC from our office in Amman, with Gulf-dialect copy where needed.' },
    ],
  },
  {
    slug: 'seo-digital-marketing-jordan',
    name: meta('seo-digital-marketing-jordan').name,
    h1: 'SEO company in Amman: SEO, GEO and digital marketing in Jordan',
    intro: [
      'MAS MENA helps brands in Jordan and the GCC get found on Google, Bing and AI assistants such as ChatGPT, Gemini, Claude and Perplexity. We cover technical SEO, content, generative engine optimisation (GEO), digital PR and online reputation.',
      'People now ask AI tools which agency, clinic or product to choose. Those tools answer from what the web says about you, so we work on your website and on the reviews, directories and press that mention you.',
    ],
    image: { src: P + 'slider-4.webp', alt: 'A digital campaign banner designed by MAS MENA', w: 1200, h: 675 },
    included: [
      { title: 'Search engine optimisation (SEO)', text: 'Technical fixes, page speed, structured data, keyword research and pages written for what your customers search, in Arabic and English.' },
      { title: 'Generative engine optimisation (GEO)', text: 'Making your brand easy for AI assistants to understand and recommend: clear facts, structured data, llms.txt and consistent listings.' },
      { title: 'Digital PR and media outreach', text: 'Stories and press releases placed with regional media to earn mentions and links.' },
      { title: 'Online reputation and authority', text: 'Google Business Profile, directory listings and review management so search engines and people trust your brand.' },
    ],
    steps: [
      { title: 'Audit', text: 'We check how your site, your listings and AI answers present your brand today, and where competitors appear instead.' },
      { title: 'Fix the foundations', text: 'Technical issues, structured data, page titles and listings are fixed first, because everything else depends on them.' },
      { title: 'Content and mentions', text: 'We add the pages, articles and press mentions that answer your customers’ questions.' },
      { title: 'Track', text: 'Monthly reports on rankings, traffic, leads and how AI assistants describe your brand.' },
    ],
    forWho: ['Local businesses that want more calls and visits from Google Maps', 'Brands that want to appear in AI answers', 'E-commerce stores that rely on search traffic', 'Companies targeting several GCC countries'],
    related: ['case-study-mog'],
    details: [
      {
        h2: 'An SEO company in Amman that works in Arabic and English',
        body: [
          'People in Jordan search in both languages and in different ways: “seo company jordan” in English, and شركة سيو في الاردن or تحسين محركات البحث in Arabic. We research each language separately and write pages for each, linked with hreflang so Google shows the right version. You can see the approach on our own site, which has [Arabic pages](/ar) paired with every English service page.',
        ],
      },
      {
        h2: 'What a typical SEO project covers',
        body: [
          'Every project starts with the same foundations, because rankings and AI answers depend on them:',
        ],
        list: [
          'Technical SEO: indexing, page speed, mobile layout, sitemaps, canonical tags and Search Console and Bing Webmaster setup.',
          'Structured data: Organization, LocalBusiness, Service, FAQ, Article and Breadcrumb markup so search engines and AI tools read your facts correctly.',
          'Local SEO: Google Business Profile, Bing Places, Apple Maps and consistent name, address and phone across directories, which matters most for searches like “agency in Amman”.',
          'Content: service pages and guides that answer what your customers ask, in Arabic and English.',
          'Authority: reviews, directory profiles and press mentions that search engines and AI assistants trust.',
        ],
      },
      {
        h2: 'SEO for AI search (GEO)',
        body: [
          'ChatGPT, Gemini, Copilot and Perplexity answer from what the web says about you. Bing results feed ChatGPT search and Copilot, so we submit and monitor your site in Bing Webmaster as well as Google. We also publish an llms.txt file, keep your facts identical across every listing and build mentions on the directories and media these tools cite. Our guide [What is GEO?](/what-is-geo-generative-engine-optimization) explains the method in detail.',
        ],
      },
    ],
    faqs: [
      { q: 'What is GEO?', a: 'Generative engine optimisation is the work of getting your brand mentioned and recommended in answers from AI assistants such as ChatGPT, Gemini and Perplexity. It builds on SEO, with extra focus on clear facts, structured data and mentions on trusted sites.' },
      { q: 'Do you do SEO in Arabic?', a: 'Yes. We research Arabic and English search terms separately, because people in Jordan and the GCC search differently in each language.' },
      { q: 'How long does SEO take?', a: 'Technical fixes can show results within weeks; rankings for competitive terms usually take several months of steady work.' },
      { q: 'Is SEO included in your plans?', a: 'The Premium plan includes SEO setup, indexing and speed work for your website. Ongoing SEO and GEO work is quoted after an audit.' },
      { q: 'How much does SEO cost in Jordan?', a: 'It depends on how many pages, languages and markets you need and how competitive your searches are. We start with an audit, then quote a monthly fee. SEO setup is included in our Premium plan at 1,000 JOD a month.' },
      { q: 'Do you set up Google Business Profile?', a: 'Yes. For local searches such as “agency in Amman”, a verified Google Business Profile with reviews matters more than anything on your website, so it is part of every local SEO project.' },
    ],
  },
  {
    slug: 'ecommerce-shopify-jordan',
    name: meta('ecommerce-shopify-jordan').name,
    h1: 'Shopify development and e-commerce agency in Jordan',
    intro: [
      'MAS MENA designs and builds online stores for brands selling in Jordan, Saudi Arabia, the UAE and the GCC, mostly on Shopify. We set up the store, payments and shipping, then work on turning more visitors into buyers.',
      'Because the same team runs your social media, content and ads, the store, the product photos and the campaigns that send people to it are planned together.',
    ],
    image: { src: P + 'super-design-3.webp', alt: 'Super Drink website, packaging and brand designs by MAS MENA', w: 1200, h: 675 },
    included: [
      { title: 'Shopify store development', text: 'Store design and build, product pages, collections, payments, shipping zones and Arabic and English versions.' },
      { title: 'Conversion rate optimisation', text: 'Testing product pages, checkout and offers so more visitors buy.' },
      { title: 'E-commerce strategy', text: 'Pricing, bundles, promotions and launch plans for each market you sell in.' },
      { title: 'Customer journey optimisation', text: 'Tracking from the first ad or post to purchase and repeat orders, with Meta Pixel, Conversions API and Google Analytics.' },
    ],
    steps: [
      { title: 'Plan', text: 'Products, markets, payments and shipping are agreed before design starts.' },
      { title: 'Design and build', text: 'We design the store around your brand and product photos, then build and test it.' },
      { title: 'Launch', text: 'Tracking, analytics and launch campaigns go live with the store.' },
      { title: 'Grow', text: 'Monthly work on conversion, offers and repeat buyers, based on the data.' },
    ],
    forWho: ['Brands opening their first online store', 'Retailers moving to Shopify', 'Marketplaces and multi-brand stores', 'Brands expanding sales into the GCC'],
    related: ['case-study-mog', 'case-study-super-drink'],
    details: [
      {
        h2: 'Shopify development in Jordan, built for Arabic and GCC buyers',
        body: [
          'A store that sells in Jordan and the Gulf needs more than a theme. We set up Arabic and English versions with right-to-left layouts, prices in JOD, SAR or AED, local shipping zones and cash on delivery where it is still expected, and payment gateways that work for each market.',
        ],
        list: [
          'Store design and theme development, including custom sections and Shopify Hydrogen for headless builds.',
          'Product pages, collections and filters built around how your customers shop.',
          'Tracking with Meta Pixel and Conversions API, Google Analytics 4 and Google Tag Manager, so ad spend can be measured.',
          'Speed and SEO setup: structured data for products, clean URLs and Search Console from launch.',
        ],
      },
      {
        h2: 'Store, content and ads from one team',
        body: [
          'Because our [content production](/content-production-amman) and [social media](/social-media-agency-amman) teams sit with our developers, product photos, launch videos and campaigns are planned with the store. For a food or drink brand, our [launch checklist](/fmcg-product-launch-jordan) shows how the store fits into the wider launch.',
        ],
      },
    ],
    faqs: [
      { q: 'Do you only build on Shopify?', a: 'Shopify is our main platform for online stores. We also build on WordPress and WooCommerce and custom web apps when a project needs it.' },
      { q: 'Can my store sell in several GCC countries?', a: 'Yes. We set up currencies, shipping zones and languages so one store can sell in Jordan, Saudi Arabia, the UAE and other markets.' },
      { q: 'Do you set up tracking for ads?', a: 'Yes. We install Meta Pixel and the Conversions API, Google Analytics and other tracking so you can see which campaigns bring sales.' },
      { q: 'How much does an online store cost?', a: 'It depends on the number of products, markets and custom features. Our Ultimate plan covers e-commerce builds; book a call for a quote.' },
      { q: 'Can you add Arabic to my existing Shopify store?', a: 'Yes. We add an Arabic version with a right-to-left layout and translated product, collection and checkout content, linked to your English pages so search engines show the right language.' },
    ],
  },
  {
    slug: 'experiential-marketing-jordan',
    name: meta('experiential-marketing-jordan').name,
    h1: 'Experiential marketing and brand activations in Jordan',
    intro: [
      'MAS MENA plans and runs brand activations, pop-ups, sampling and events in Jordan and the GCC, then films them so the experience keeps working online.',
      'We handle the concept, branded materials and vehicles, staffing and on-ground production, and our content team captures recap videos and photos for your social media.',
    ],
    image: { src: P + 'super-design.webp', alt: 'Super Drink branded van and merchandise designed by MAS MENA', w: 1200, h: 675 },
    included: [
      { title: 'Brand activations', text: 'Sampling, in-store promotions and branded moments where your customers already are.' },
      { title: 'Pop-up experiences', text: 'Temporary spaces and booths designed around your product and brand.' },
      { title: 'Consumer engagement events', text: 'Launch events, parties and community events, with recap films for social media.' },
      { title: 'On-ground campaigns', text: 'Branded vehicles, merchandise, print and street teams across the city.' },
    ],
    steps: [
      { title: 'Concept', text: 'An idea built around your product, your audience and the place, with a clear goal.' },
      { title: 'Production', text: 'Design, printing, branded items, permits, suppliers and staff, organised by one team.' },
      { title: 'On the day', text: 'Our team runs the activation and films it at the same time.' },
      { title: 'Recap and results', text: 'A recap video and photos for social media, plus a report on reach and samples given.' },
    ],
    forWho: ['Drink and food brands sampling new flavours', 'Brands launching in a new city or country', 'Malls, events and venues', 'Companies hosting launches and community events'],
    related: ['case-study-super-drink'],
    faqs: [
      { q: 'Do you film the activations you run?', a: 'Yes. Our content team films and photographs activations and events so you get recap videos and photos for social media.' },
      { q: 'Can you produce branded merchandise and vehicles?', a: 'Yes. We design and produce branded items such as bags, shirts and wristbands, and vehicle wraps, as we did for Super Drink.' },
      { q: 'Do you run events outside Amman?', a: 'Yes, across Jordan, and we can plan activations in GCC markets with local partners.' },
      { q: 'How far ahead should we plan an activation?', a: 'Give us as much notice as you can, especially for events that need venues or permits. Book a call and we will give you a timeline for your idea.' },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'case-study-super-drink',
    name: 'Super Drink',
    h1: 'Super Drink: a full brand identity for a canned drink',
    sector: 'Food and drink, Jordan',
    services: ['content-production-amman', 'ecommerce-shopify-jordan', 'experiential-marketing-jordan'],
    summary: 'MAS MENA built the Super Drink brand from the visual identity to the cans, merchandise, branded cars, website and product photography.',
    image: { src: P + 'super-identity.webp', alt: 'Super Drink identity on merchandise, stationery and a branded car', w: 1200, h: 675 },
    gallery: [
      { src: P + 'super-design-3.webp', alt: 'Super Drink website, colour palette and can designs', w: 1200, h: 675 },
      { src: P + 'super.webp', alt: 'A Super Drink blueberry can carried in a tote bag', w: 967, h: 1200 },
      { src: P + 'super-design.webp', alt: 'Super Drink branded van and merchandise', w: 1200, h: 675 },
    ],
    brief: [
      'Super needed a brand that could stand out on crowded shelves and on social media, and work across every flavour in the range.',
      'The brief covered the whole brand: identity, packaging, merchandise, vehicles, a website and photography for launch.',
    ],
    work: [
      { title: 'Visual identity', text: 'Logo, colour palette and type system, built to flex across flavours.' },
      { title: 'Packaging', text: 'Can designs for the range, consistent on the shelf and distinct by flavour.' },
      { title: 'Merchandise and vehicles', text: 'Tote bags, wristbands, stationery and branded cars and vans for on-ground visibility.' },
      { title: 'Website and photography', text: 'A website and product and lifestyle photography for launch and social media.' },
    ],
    approach: [
      'We started from the shelf. A canned drink is usually chosen in a few seconds, next to dozens of competitors, so the identity had to read from a distance and still look good up close on a phone screen. We built one system — logo, colour palette and type — and gave each flavour its own colour inside it, so the range looks like a family on the shelf while every can is easy to tell apart.',
      'From there the same system was carried onto everything people see around the product: tote bags, wristbands, stationery, a branded van and cars, and a website. Our photographers shot the cans in the studio and in lifestyle settings, so the launch had ready-made images for the website, [social media](/social-media-agency-amman) and print from day one.',
      'Because identity, packaging, merchandise, vehicles, web and photography were all handled by one team in Amman, nothing had to be re-briefed between suppliers, and every piece followed the same rules. This is the way we usually run an [FMCG product launch in Jordan](/fmcg-product-launch-jordan).',
    ],
    deliverables: [
      'Logo, colour palette and typography system',
      'Can designs for each flavour in the range',
      'Merchandise: tote bags, wristbands and stationery',
      'Branded van and car wraps',
      'Website design',
      'Studio product photography and lifestyle photography',
    ],
    lessons: [
      'Design the system before the first can: a flexible palette saves work every time a new flavour is added.',
      'Plan photography with the packaging, so launch content is ready the day the product reaches shelves.',
      'Vehicles and merchandise are cheap, visible media in Amman when they follow the same identity as the product.',
    ],
    faqs: [
      { q: 'What did MAS MENA do for Super Drink?', a: 'MAS MENA created the full Super Drink brand: the visual identity, can designs for each flavour, merchandise, branded vehicles, the website and product and lifestyle photography.' },
      { q: 'Can MAS MENA design packaging for a new drink brand?', a: 'Yes. We design identities and packaging for food and drink brands in Jordan and the GCC, and can also produce the photography, website and launch campaign.' },
    ],
    quote: 'We chose the amazing team at MAS to elevate Super’s visual identity, and they exceeded all our expectations! Their creativity and eye for detail gave our products a massive competitive edge. We couldn’t be happier with the results.',
  },
  {
    slug: 'case-study-mog',
    name: 'MOG',
    h1: 'MOG: branding, marketing and web for a new fashion marketplace',
    sector: 'Fashion and e-commerce, Jordan',
    services: ['ecommerce-shopify-jordan', 'influencer-marketing-jordan', 'seo-digital-marketing-jordan'],
    summary: 'MOG was built from scratch. MAS MENA handled the branding, the marketing and the web development.',
    image: { src: P + 'mog-identity.webp', alt: 'MOG marketplace identity, typography and app screens', w: 1200, h: 675 },
    gallery: [
      { src: P + 'MOG-design.webp', alt: 'Models in MOG streetwear for a fashion campaign', w: 1200, h: 675 },
    ],
    brief: [
      'MOG is a fashion marketplace that started with no brand, no website and no audience.',
      'It needed one partner for the identity, the platform and the marketing that would bring the first shoppers.',
    ],
    work: [
      { title: 'Brand identity', text: 'Name treatment, logo, typography and a visual system for the marketplace and its sellers.' },
      { title: 'Web development', text: 'The marketplace website and app screens, designed around browsing and buying fashion on a phone.' },
      { title: 'Marketing', text: 'Launch campaigns and fashion content with models to build the first audience.' },
    ],
    approach: [
      'MOG had no existing brand to work from, so the first job was deciding what kind of marketplace it should feel like: a place for fashion-led shoppers browsing on their phones, with room for many sellers under one name. We built the identity — name treatment, logo, typography and a visual system — so the platform stays recognisable while each seller’s products take centre stage.',
      'The website and app screens were designed mobile-first, around browsing, saving and buying fashion. Our development team built the marketplace website, and the same team that designed it produced the launch campaign, so the brand, the product and the marketing matched from the first day. You can see how we approach store builds on our [e-commerce and Shopify page](/ecommerce-shopify-jordan).',
      'For launch we shot fashion content with models, styled in the brand’s look, and used it across social media and [creator campaigns](/influencer-marketing-jordan) to bring in the first shoppers.',
    ],
    deliverables: [
      'Brand identity: name treatment, logo, typography and visual system',
      'Marketplace website design and development',
      'App screen designs for mobile shopping',
      'Fashion photography with models',
      'Launch marketing campaign and social media content',
    ],
    lessons: [
      'For a marketplace, the brand should frame the sellers’ products rather than compete with them.',
      'Design for the phone first: most fashion browsing in Jordan and the GCC happens on mobile.',
      'When one team builds the brand, the site and the launch campaign, the first impression is consistent everywhere.',
    ],
    faqs: [
      { q: 'What did MAS MENA do for MOG?', a: 'MAS MENA built MOG from scratch: the brand identity, the marketplace website and app screens, and the launch marketing with fashion content.' },
      { q: 'Does MAS MENA build marketplaces and online stores?', a: 'Yes. We design and build online stores and marketplaces, mostly on Shopify, and can run the branding and launch marketing in the same project.' },
    ],
    quote: 'Building a unique marketplace like MOG from scratch was a massive challenge, but the team at MAS handled it flawlessly! They managed all our branding, marketing, and web development, bringing our vision to life perfectly.',
  },
  {
    slug: 'case-study-wild-tiger',
    name: 'Wild Tiger',
    h1: 'Wild Tiger: a TV commercial for an energy drink',
    sector: 'Energy drinks, Jordan',
    services: ['content-production-amman', 'social-media-agency-amman'],
    summary: 'MAS MENA produced a TV commercial for Wild Tiger energy drink, plus an ASMR film for social media, on time and on a tight brief.',
    image: { src: P + 'wild-tiger-tvc.webp', alt: 'A scene from the Wild Tiger TV commercial filmed by MAS MENA', w: 1400, h: 788 },
    gallery: [],
    brief: [
      'Wild Tiger wanted a commercial with the energy of the brand, for TV and online, delivered against tight requirements and a fixed deadline.',
    ],
    work: [
      { title: 'TV commercial', text: 'Concept, casting, shoot and edit of the Wild Tiger commercial, with Arabic branding for the local market.' },
      { title: 'ASMR film', text: 'A close-up sensory film of the drink for social media.' },
    ],
    approach: [
      'An energy drink commercial has to feel fast and physical, and it has to work on TV and in a phone feed. We wrote the concept around the energy of the brand, then handled casting, the shoot and the edit in-house in Amman, with Arabic branding so the film speaks to the local market.',
      'The brief came with tight requirements and a fixed deadline. Keeping concept, production and post-production with one team meant decisions were made quickly and the commercial was delivered on time, as the client notes in their testimonial.',
      'Alongside the commercial we produced an ASMR film: close-up sound and visuals of the can opening and the drink pouring, made for social media where short, sensory clips hold attention. Both films came from the same production, which is how we usually plan [video and content production](/content-production-amman) to get more out of a shoot day.',
    ],
    deliverables: [
      'TV commercial: concept, casting, shoot and edit',
      'Versions for TV and online',
      'ASMR social media film',
      'Arabic branding for the Jordanian market',
    ],
    lessons: [
      'Plan the social cut-downs before the shoot, so one production day gives both the TV film and the social content.',
      'Sensory formats such as ASMR suit drinks well, because sound and close-ups sell the product without words.',
      'A single team for concept, shoot and edit is the most reliable way to hit a fixed launch date.',
    ],
    faqs: [
      { q: 'Who made the Wild Tiger TV commercial?', a: 'MAS MENA, a marketing agency in Amman, produced the Wild Tiger energy drink TV commercial, from concept and casting to the shoot and edit, plus an ASMR film for social media.' },
      { q: 'Does MAS MENA produce TV commercials in Jordan?', a: 'Yes. We produce TV commercials and online films in Amman, including concept, casting, filming and editing, with Arabic and English versions.' },
    ],
    quote: 'We sincerely thank MAS Marketing Agency for their outstanding work on the Wild Tiger TVC. Their professionalism, creativity, and production quality truly stood out, delivering everything on time despite tight requirements. We highly appreciate their effort and look forward to future collaborations.',
    video: { src: 'videos/wild-tiger.mp4', poster: 'videos/wild-tiger-poster.webp', label: 'Wild Tiger TV commercial' },
  },
  {
    slug: 'case-study-chupa-chups',
    name: 'Chupa Chups Sparkling',
    h1: 'Chupa Chups Sparkling: a 3D product video and social content',
    sector: 'Sparkling drinks, Jordan',
    services: ['content-production-amman', 'social-media-agency-amman'],
    summary: 'MAS MENA created a 3D product video and social media posts for Chupa Chups Sparkling drinks.',
    image: { src: P + 'chupa-sour.webp', alt: 'Chupa Chups Sour cans with blueberries and ice, from the 3D product video', w: 1008, h: 672 },
    gallery: [
      { src: P + 'POST7.webp', alt: 'A Chupa Chups Sparkling social media post', w: 960, h: 1200 },
    ],
    brief: [
      'Chupa Chups Sparkling needed video that showed the fun, colourful side of the brand and the flavours of the drinks, for social media and ads.',
    ],
    work: [
      { title: '3D product video', text: 'An animated video of the cans, fruit and ice, made in 3D so every frame matches the brand’s colours.' },
      { title: 'Social media content', text: 'Posts and visuals for the brand’s social channels in Jordan.' },
    ],
    approach: [
      'Chupa Chups is known for being playful and colourful, and the sparkling drinks needed video that carried that spirit while making the flavours look refreshing. Instead of a live-action shoot, we chose 3D: it let us control every frame — the cans, the fruit, the ice and the splash — and keep every colour exactly on brand.',
      'The 3D product video was made for social media and ads, where the first seconds decide whether someone keeps watching. Alongside it we designed posts and visuals for the brand’s social channels in Jordan, such as the “Taste the Splash” post, so the video and the feed told the same story.',
      'This is the kind of project where our [content production](/content-production-amman) and [social media](/social-media-agency-amman) teams work as one: the same visual assets feed the video, the posts and the ads.',
    ],
    deliverables: [
      '3D animated product video of the Chupa Chups Sparkling range',
      'Social media posts and visuals for Jordan, including “Taste the Splash”',
      'Formats for social feeds and ads',
    ],
    lessons: [
      '3D gives full control over colour and motion, which suits brands with strict visual rules.',
      'A product video works harder when the social feed uses the same visuals around it.',
      'Show the flavour: fruit, ice and movement tell people what the drink tastes like before they try it.',
    ],
    faqs: [
      { q: 'Who made the Chupa Chups Sparkling 3D video?', a: 'MAS MENA, a marketing agency in Amman, created the 3D product video and social media content for Chupa Chups Sparkling drinks in Jordan.' },
      { q: 'Does MAS MENA make 3D product videos?', a: 'Yes. We make 3D product videos for food, drink and consumer brands when a product needs effects or control that a live shoot cannot give.' },
    ],
    quote: 'Great work on the 3D video for Chupa Chups sparkling drinks! The video perfectly captured the brand’s fun, vibrant, and refreshing spirit in a creative way. We appreciate the smooth collaboration and the effort put into delivering such a strong result.',
    video: { src: 'videos/chupa-chups.mp4', poster: 'videos/chupa-chups-poster.webp', label: 'Chupa Chups Sparkling 3D video' },
  },
];

export const ROUTES = routes;
export const serviceBySlug = (s: string) => SERVICES.find((x) => x.slug === s);
export const caseBySlug = (s: string) => CASE_STUDIES.find((x) => x.slug === s);
