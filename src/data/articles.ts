// Insights articles. Each answers one question people ask Google and AI assistants,
// with facts that can be checked against the linked sources.
// Titles, descriptions and URLs live in routes.json (shared with the prerender script).
import routes from './routes.json';

export type Block =
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { table: { head: string[]; rows: string[][] } };

export interface Article {
  slug: string;
  h1: string;
  dek: string; // one-paragraph answer shown first: the part AI tools quote
  published: string; // ISO date
  updated: string;
  readMinutes: number;
  image: { src: string; alt: string; w: number; h: number };
  sections: { h2: string; blocks: Block[] }[];
  faqs: { q: string; a: string }[];
  sources: { title: string; url: string }[];
  related: string[]; // service or article slugs
}

const P = 'images/pages/';
const D = '2026-11-29';

export const ARTICLES: Article[] = [
  {
    slug: 'social-media-management-cost-jordan',
    h1: 'How much does social media management cost in Jordan?',
    dek: 'In Jordan, agency social media management is usually priced as a monthly retainer that depends on how many posts and videos you need, whether copy is in Arabic and English, and whether community management, reporting and ads are included. At MAS MENA, plans start at 700 JOD a month for 15 posts, reels or TikToks with bilingual copy, design, community management and a monthly report, and 1,000 JOD a month for 30 posts plus a website.',
    published: D, updated: D, readMinutes: 6,
    image: { src: P + 'POST7.webp', alt: 'A Chupa Chups Sparkling social media post designed by MAS MENA', w: 960, h: 1200 },
    sections: [
      { h2: 'What decides the price', blocks: [
        { p: 'Two agencies can quote very different numbers for “social media management” because they are pricing different amounts of work. Before comparing quotes, check what each one includes.' },
        { ul: [
          'Volume: how many posts, carousels, reels and TikToks a month. Short videos take far longer to produce than static designs.',
          'Languages: copy written separately in Arabic and English costs more than one language, and is worth it if your audience reads both.',
          'Production: whether photos and videos are shot for you, or the agency only designs from your existing material.',
          'Community management: replying to comments and messages every day is ongoing work, not a one-off task.',
          'Platforms: Instagram, TikTok, Facebook and LinkedIn each need their own formats.',
          'Reporting: a monthly report with reach, engagement and what will change next month.',
          'Paid media: ad management fees are usually separate from the budget you spend on the platforms themselves.',
        ] },
      ] },
      { h2: 'MAS MENA plans and what they include', blocks: [
        { table: { head: ['Plan', 'Price', 'Includes'], rows: [
          ['Basic', '700 JOD / month', '15 posts, reels or TikToks; copy in English and Arabic; graphic design; hashtag and trend research; community management; monthly report'],
          ['Premium', '1,000 JOD / month', 'Everything in Basic; 30 posts, reels or TikToks; a website of up to 8 pages with SEO setup; conversion tracking; an account manager'],
          ['Ultimate', 'Quoted per brief', 'Omnichannel strategy; e-commerce and web apps; creator campaigns across the GCC; paid media; TV, radio and out-of-home planning'],
        ] } },
        { p: 'Prices are in Jordanian dinars. Influencer fees, large video shoots and advertising budgets are quoted separately because they change from campaign to campaign.' },
      ] },
      { h2: 'In-house, freelancer or agency?', blocks: [
        { p: 'A full-time social media employee gives you someone in the office, but one person rarely covers strategy, design, video, Arabic and English copy and reporting equally well. A freelancer can be cheaper for a single skill. An agency costs more than a freelancer but gives you a team: strategist, designers, video crew, copywriters and an account manager under one monthly fee. See what is included in our [social media management in Amman](/social-media-agency-amman).' },
        { p: 'A practical test: list everything you need each month, then ask each option to price that exact list.' },
      ] },
      { h2: 'How to compare quotes', blocks: [
        { ol: [
          'Ask for the number of posts and videos per month in writing.',
          'Ask who writes the Arabic copy and in which dialect.',
          'Ask whether shoots are included or charged separately.',
          'Ask how fast comments and messages are answered.',
          'Ask for a sample monthly report.',
          'Ask about the notice period if you want to change or stop.',
        ] },
      ] },
    ],
    faqs: [
      { q: 'What is the cheapest MAS MENA social media plan?', a: 'The Basic plan at 700 JOD a month: 15 posts, reels or TikToks with copy in English and Arabic, design, community management and a monthly report.' },
      { q: 'Is ad spend included in a social media plan?', a: 'No. The money you spend on Meta, TikTok or Google ads is paid to the platforms and is separate from the agency’s management fee.' },
      { q: 'Do agencies in Jordan charge in dinars or dollars?', a: 'Local agencies usually quote in Jordanian dinars. MAS MENA prices its monthly plans in JOD.' },
    ],
    sources: [
      { title: 'MAS MENA monthly plans', url: 'https://masmena.com/#pricing' },
    ],
    related: ['social-media-agency-amman', 'how-to-choose-marketing-agency-amman', 'social-media-platforms-jordan'],
  },
  {
    slug: 'how-to-choose-marketing-agency-amman',
    h1: 'How to choose a marketing agency in Amman: 12 questions to ask',
    dek: 'To choose a marketing agency in Amman, compare agencies on real work for brands like yours, who will actually do the work, how they write in Arabic, what is included in the monthly fee, how they measure results and how easy it is to leave. The 12 questions below cover each of these and take about 30 minutes to ask on a first call.',
    published: D, updated: D, readMinutes: 7,
    image: { src: P + 'super-identity.webp', alt: 'Super Drink brand identity designed by MAS MENA', w: 1200, h: 675 },
    sections: [
      { h2: 'Work and experience', blocks: [
        { ol: [
          'Can you show work for brands in our sector, and what did it achieve? Look for case studies with a brief, the work and a result, not only nice visuals.',
          'Which of these clients can we speak to? A reference call tells you more than a testimonial on a website.',
          'Have you run campaigns in the markets we sell in? Jordan, Saudi Arabia and the UAE have different audiences, platforms and advertising rules.',
        ] },
      ] },
      { h2: 'Team and process', blocks: [
        { ol: [
          'Who will work on our account day to day? Ask for names and roles, not just the people in the pitch.',
          'What do you do in-house and what do you outsource? Production, influencer booking and web development are often subcontracted.',
          'Who writes the Arabic copy, and in which dialect? Translated English rarely sounds natural to a Jordanian or Gulf audience.',
          'How does a campaign run from brief to report? A clear process usually means fewer surprises.',
        ] },
      ] },
      { h2: 'Money and contracts', blocks: [
        { ol: [
          'Exactly what does the monthly fee include? Number of posts, videos, shoots, revisions and reports.',
          'What costs extra? Ad budgets, influencer fees, printing and large shoots are usually separate.',
          'What is the notice period, and who owns the content and accounts if we leave?',
        ] },
      ] },
      { h2: 'Results', blocks: [
        { ol: [
          'Which KPIs will you report on, and how often? Agree them before you start.',
          'What will you change if the first month underperforms? Good agencies have an answer ready.',
        ] },
        { p: 'If an agency guarantees a number of followers or a first-page Google ranking, treat it as a warning sign: nobody controls those outcomes.' },
      ] },
    ],
    faqs: [
      { q: 'How many agencies should we talk to?', a: 'Three is usually enough to compare approaches and prices without losing weeks to pitches.' },
      { q: 'Should we choose a specialist or a full-service agency?', a: 'A specialist is strong at one thing. A full-service agency such as MAS MENA plans content, creators, ads, web and activations together, which helps when channels need to work as one campaign.' },
      { q: 'How long should a first contract be?', a: 'Many brands start with three months: long enough to see results from social media and creator work, short enough to change course.' },
    ],
    sources: [
      { title: 'MAS MENA case studies', url: 'https://masmena.com/services' },
    ],
    related: ['social-media-management-cost-jordan', 'influencer-marketing-rules-saudi-uae', 'what-is-geo-generative-engine-optimization'],
  },
  {
    slug: 'influencer-marketing-rules-saudi-uae',
    h1: 'Influencer marketing rules in Saudi Arabia and the UAE: what brands need to know',
    dek: 'Both Saudi Arabia and the UAE require influencers who publish advertising to hold a government licence. In Saudi Arabia it is the Mawthooq licence from the General Commission for Audiovisual Media (GCAM), issued through the Ilam platform. In the UAE it is the Advertiser Permit from the UAE Media Council, mandatory from 1 February 2026. Brands should check a creator’s licence before paying for a post.',
    published: D, updated: D, readMinutes: 7,
    image: { src: P + 'MOG-design.webp', alt: 'Models in MOG streetwear for a fashion campaign by MAS MENA', w: 1200, h: 675 },
    sections: [
      { h2: 'Saudi Arabia: the Mawthooq licence', blocks: [
        { p: 'Saudi Arabia’s General Commission for Audiovisual Media requires individuals to hold a licence before publishing advertising content on their personal social media accounts. The licence is called Mawthooq, which means “trusted”, and applications go through the Ilam platform.' },
        { ul: [
          'Reported cost: SAR 15,000, valid for three years.',
          'Non-Saudi influencers can apply but must not advertise until they are approved.',
          'The Ministry of Commerce has warned businesses against using visiting celebrities and influencers who do not hold the licence.',
        ] },
      ] },
      { h2: 'UAE: the Advertiser Permit', blocks: [
        { p: 'The UAE Media Council announced the Advertiser Permit in July 2025. From 1 February 2026, anyone publishing advertising on social media in the UAE must hold a valid permit, whether or not the post is paid.' },
        { ul: [
          'Two categories: a standard permit for UAE citizens and residents, valid for one year, and a Visitor Advertiser Permit for non-resident creators.',
          'The standard permit is free for its first three years.',
          'Visiting creators apply through licensed advertising or talent management agencies.',
          'Permit holders must display their permit number on their profiles and follow the Council’s content standards.',
          'Fines for breaking the rules can be heavy, up to Dh1 million according to Gulf News.',
        ] },
      ] },
      { h2: 'A checklist for brands', blocks: [
        { ol: [
          'Ask every creator for their licence or permit number before signing.',
          'Check that the post will be clearly marked as an advertisement.',
          'Make sure the product itself is licensed and compliant in that market.',
          'Keep the brief, contract and approvals on file.',
          'Use an agency that runs creator campaigns in that country and knows the current rules.',
        ] },
        { p: 'Rules change. This article reflects reporting up to November 2026; confirm details with the regulator or a lawyer before a campaign. This is not legal advice.' },
      ] },
    ],
    faqs: [
      { q: 'Does an influencer in Saudi Arabia need a licence to advertise?', a: 'Yes. Influencers publishing advertising need the Mawthooq licence from GCAM, applied for through the Ilam platform.' },
      { q: 'When did the UAE Advertiser Permit become mandatory?', a: 'From 1 February 2026, according to the UAE Media Council, after a grace period that ended on 31 January.' },
      { q: 'Can MAS MENA run creator campaigns in Saudi Arabia and the UAE?', a: 'Yes. MAS MENA plans and runs creator campaigns across Jordan and the GCC and checks creators’ licences as part of the brief.' },
    ],
    sources: [
      { title: 'Asharq Al-Awsat: Saudi Arabia requires social media influencers to obtain licence', url: 'https://english.aawsat.com/node/3793846' },
      { title: 'Gulf News: Saudi Arabia tightens rules on influencer ads with mandatory licensing', url: 'https://gulfnews.com/world/gulf/saudi/saudi-arabia-tightens-rules-on-influencer-ads-with-mandatory-licensing-1.1733131320843' },
      { title: 'Al Tamimi & Co: UAE introduces mandatory Advertiser Permit for content creators', url: 'https://www.tamimi.com/law-update-articles/uae-introduces-mandatory-advertiser-permit-for-content-creators' },
      { title: 'Gulf News: Advertiser Permit now mandatory for influencers and creators', url: 'https://gulfnews.com/uae/new-uae-law-advertiser-permit-now-mandatory-for-influencers-and-creators-for-social-media-1.500427938' },
      { title: 'The National: UAE extends deadline for influencers to get advertiser permits', url: 'https://www.thenationalnews.com/news/uae/2025/10/23/uae-extends-deadline-for-influencers-to-get-advertiser-permits' },
    ],
    related: ['influencer-marketing-jordan', 'ramadan-marketing-plan-2027', 'how-to-choose-marketing-agency-amman'],
  },
  {
    slug: 'what-is-geo-generative-engine-optimization',
    h1: 'What is GEO? How to get your brand recommended by ChatGPT and other AI tools',
    dek: 'GEO, or generative engine optimisation, is the work of making your brand easy for AI assistants such as ChatGPT, Gemini, Claude, Copilot and Perplexity to find, understand and recommend. It builds on SEO: AI tools answer from what the web says about you, so GEO means clear facts on your own site, structured data, consistent business listings, reviews and mentions on sites the AI already trusts.',
    published: D, updated: D, readMinutes: 8,
    image: { src: P + 'slider-4.webp', alt: 'A digital campaign banner designed by MAS MENA', w: 1200, h: 675 },
    sections: [
      { h2: 'How AI assistants decide what to recommend', blocks: [
        { p: 'When someone asks an AI assistant “which marketing agency in Amman should I use?”, the answer is built from pages the tool has read or searches in real time. Brands that are described clearly and consistently across many trusted pages are more likely to be named. Brands that only describe themselves on their own homepage, in vague slogans, are easy to skip. This is the work our [SEO and GEO team in Amman](/seo-digital-marketing-jordan) does for brands in Jordan and the GCC.' },
      ] },
      { h2: 'GEO checklist for your website', blocks: [
        { ol: [
          'Say plainly what you are, where you are and who you serve, in text, near the top of the page.',
          'Give each service its own page that answers real questions, with prices or price ranges where you can.',
          'Add structured data (schema.org) for your organisation, services, FAQs and articles.',
          'Make sure pages work without JavaScript, or are prerendered, so crawlers can read them.',
          'Publish an llms.txt file that summarises your business and links to your key pages.',
          'Write FAQs in the words customers use, and answer in the first sentence.',
          'Keep your name, address and phone exactly the same everywhere.',
        ] },
      ] },
      { h2: 'GEO checklist off your website', blocks: [
        { ul: [
          'A complete Google Business Profile, Bing Places listing and Apple Business Connect listing.',
          'Profiles on directories AI tools read, such as Clutch, GoodFirms, DesignRush and LinkedIn.',
          'Reviews from real clients on Google and directories.',
          'Mentions in regional press, partner websites and industry lists.',
          'Case studies with real numbers that others can cite.',
        ] },
      ] },
      { h2: 'How to measure GEO', blocks: [
        { p: 'Ask the main AI assistants the questions your customers ask, every month, and record whether your brand is named and which sources are cited. Bing Webmaster Tools also has an AI Performance report (in preview) that shows when your pages are cited in Copilot and Bing’s AI answers.' },
      ] },
    ],
    faqs: [
      { q: 'Is GEO different from SEO?', a: 'GEO builds on SEO. SEO aims for rankings in search results; GEO aims for your brand to be named and cited in AI-generated answers. Most of the groundwork, such as clear content, structured data and authority, is shared.' },
      { q: 'How long does GEO take?', a: 'Fixes to your own site can be picked up within weeks. Building mentions, reviews and directory profiles takes months of steady work.' },
      { q: 'Does MAS MENA offer GEO?', a: 'Yes. MAS MENA offers SEO and GEO for brands in Jordan and the GCC, in Arabic and English, as part of its digital marketing service.' },
    ],
    sources: [
      { title: 'Bing Webmaster Tools: AI Performance (preview)', url: 'https://www.bing.com/webmasters' },
      { title: 'llms.txt proposal', url: 'https://llmstxt.org/' },
      { title: 'Schema.org', url: 'https://schema.org/' },
    ],
    related: ['seo-digital-marketing-jordan', 'how-to-choose-marketing-agency-amman', 'arabic-content-dialects'],
  },
  {
    slug: 'ramadan-marketing-plan-2027',
    h1: 'Ramadan 2027 marketing: a planning timeline for brands in Jordan and the GCC',
    dek: 'Ramadan 2027 is expected to begin on or around Monday, 8 February 2027, subject to moon sighting, with Eid al-Fitr expected on 9 or 10 March. Because campaign content needs to be approved, shot and scheduled before the month starts, brands should finalise their Ramadan plan by mid-December 2026 and finish production by mid-January 2027.',
    published: D, updated: D, readMinutes: 7,
    image: { src: P + 'wild-tiger-tvc.webp', alt: 'A scene from the Wild Tiger TV commercial filmed by MAS MENA', w: 1400, h: 788 },
    sections: [
      { h2: 'Key dates', blocks: [
        { table: { head: ['Milestone', 'Expected date'], rows: [
          ['Start of Ramadan 1448', 'Monday 8 February 2027 (subject to moon sighting)'],
          ['Eid al-Fitr', 'Tuesday 9 or Wednesday 10 March 2027'],
          ['Eid al-Adha', 'Mid-May 2027'],
        ] } },
        { p: 'Dates can move by a day in either direction depending on official moon sighting in each country.' },
      ] },
      { h2: 'A working timeline', blocks: [
        { ol: [
          'Now to mid-December 2026: agree goals, budget, markets and the main idea.',
          'Mid-December to early January: scripts, casting, locations, creator shortlists and media bookings. Check creator licences in Saudi Arabia and the UAE.',
          'Early to mid-January: shoots and edits, with Arabic and English versions and vertical cuts for social.',
          'Late January: approvals, scheduling and ad set-up. Teaser content goes out in the week before Ramadan.',
          'During Ramadan: post around iftar and late evening, adjust budgets weekly based on results.',
          'Last ten days and Eid: shift to gifting, offers and Eid greetings.',
        ] },
      ] },
      { h2: 'What works in Ramadan content', blocks: [
        { ul: [
          'Respectful tone: family, generosity and togetherness rather than hard selling.',
          'Timing: plan posting around iftar, suhoor and the late-evening hours when people are online.',
          'Local voice: Arabic copy in the right dialect for each market.',
          'Formats: short vertical video for Instagram and TikTok, longer films for YouTube and TV.',
          'Offers: bundles and gifting for the last ten days and Eid.',
        ] },
      ] },
    ],
    faqs: [
      { q: 'When does Ramadan 2027 start?', a: 'Astronomical calculations put the start on Monday 8 February 2027, subject to official moon sighting.' },
      { q: 'When should brands start planning Ramadan campaigns?', a: 'Around three months before. For Ramadan 2027 that means planning in November and December 2026 and producing content in January 2027.' },
      { q: 'Can MAS MENA produce Ramadan campaigns?', a: 'Yes. MAS MENA plans and produces Ramadan content, TV commercials, creator campaigns and activations for brands in Jordan and the GCC.' },
    ],
    sources: [
      { title: 'Gulf News: When does Ramadan 2027 begin?', url: 'https://gulfnews.com/uae/ramadan/when-does-ramadan-2027-begin-everything-you-need-to-know-1.500630523' },
      { title: 'Khaleej Times: Ramadan, Eid Al Fitr, Eid Al Adha 2027 likely dates', url: 'https://www.khaleejtimes.com/uae/ramadan-eid-al-fitr-eid-al-adha-2027-likely-dates' },
      { title: 'The National: Expected Ramadan 2027 start date', url: 'https://www.thenationalnews.com/news/uae/2026/09/02/expected-ramadan-2027-start-date-and-eid-al-fitr-holiday-dates-in-uae/' },
    ],
    related: ['content-production-amman', 'influencer-marketing-rules-saudi-uae', 'fmcg-product-launch-jordan'],
  },
  {
    slug: 'social-media-platforms-jordan',
    h1: 'Which social media platforms reach people in Jordan? (2027 data)',
    dek: 'Jordan had 7.21 million social media user identities in October 2026, 61.9% of the population, according to DataReportal. By advertising reach, YouTube leads with 7.21 million, followed by Facebook (5.45 million), Instagram (4.70 million), Snapchat (4.51 million), LinkedIn (2.60 million members), TikTok (2.11 million adults) and X (767 thousand).',
    published: D, updated: D, readMinutes: 5,
    image: { src: P + 'super.webp', alt: 'A Super Drink can photographed for social media by MAS MENA', w: 967, h: 1200 },
    sections: [
      { h2: 'Ad reach by platform', blocks: [
        { table: { head: ['Platform', 'Ad reach in Jordan (Oct 2026)'], rows: [
          ['YouTube', '7.21 million'],
          ['Facebook', '5.45 million'],
          ['Instagram', '4.70 million'],
          ['Snapchat', '4.51 million'],
          ['LinkedIn', '2.60 million registered members'],
          ['TikTok', '2.11 million (users aged 18+)'],
          ['X', '767 thousand'],
        ] } },
        { p: 'Ad reach figures are platform-reported estimates, not monthly active users, and the same person can be counted on several platforms.' },
      ] },
      { h2: 'What this means for brands', blocks: [
        { ul: [
          'Facebook and Instagram still reach most adults in Jordan and remain the base of most plans.',
          'YouTube has the widest reach, which makes it useful for video and pre-roll ads.',
          'Snapchat reaches more people in Jordan than many brands assume, especially younger audiences.',
          'TikTok’s ad reach counts only adults, so its real audience among under-18s is larger than the number suggests.',
          'LinkedIn is the channel for B2B, recruitment and corporate brands.',
        ] },
        { p: 'Choose platforms by who your buyers are and where they spend time, not by total numbers alone.' },
      ] },
      { h2: 'Internet use', blocks: [
        { p: 'Jordan had 11.1 million internet users in October 2026, a penetration rate of 95.6%, according to the same DataReportal report.' },
      ] },
    ],
    faqs: [
      { q: 'How many social media users are there in Jordan?', a: '7.21 million social media user identities in October 2026, equal to 61.9% of the population (DataReportal).' },
      { q: 'Which platform has the biggest ad reach in Jordan?', a: 'YouTube, with an ad reach of 7.21 million in October 2026, followed by Facebook with 5.45 million.' },
      { q: 'How many people use TikTok in Jordan?', a: 'TikTok’s ad reach among users aged 18 and over was 2.11 million in October 2026.' },
    ],
    sources: [
      { title: 'DataReportal: Digital 2027 Jordan', url: 'https://datareportal.com/reports/digital-2027-jordan' },
      { title: 'DataReportal: Digital 2026 Jordan', url: 'https://datareportal.com/reports/digital-2026-jordan' },
    ],
    related: ['social-media-agency-amman', 'social-media-management-cost-jordan', 'arabic-content-dialects'],
  },
  {
    slug: 'arabic-content-dialects',
    h1: 'Arabic content that works: dialects, tone and translation mistakes to avoid',
    dek: 'Arabic content performs best when it is written for a specific audience instead of translated from English. Social media copy in Jordan usually reads more naturally in a Jordanian (Levantine) voice, content for Saudi Arabia and the UAE in a Gulf voice, and formal content such as press releases and corporate pages in Modern Standard Arabic.',
    published: D, updated: D, readMinutes: 6,
    image: { src: P + 'chupa-sour.webp', alt: 'Chupa Chups Sour cans from a 3D video by MAS MENA', w: 1008, h: 672 },
    sections: [
      { h2: 'Choose the right register', blocks: [
        { table: { head: ['Use', 'Usually best in'], rows: [
          ['Social media posts and video scripts in Jordan', 'Jordanian / Levantine Arabic'],
          ['Social media in Saudi Arabia, the UAE and Kuwait', 'Gulf Arabic, adjusted for each market'],
          ['Websites, press releases, corporate and government', 'Modern Standard Arabic (فصحى)'],
          ['Packaging and ads seen across several countries', 'Simple Modern Standard Arabic'],
        ] } },
      ] },
      { h2: 'Common translation mistakes', blocks: [
        { ul: [
          'Word-for-word translation of English slogans and puns, which rarely carry over.',
          'Formal Arabic in casual social posts, which can feel stiff.',
          'Mixing dialects in one campaign.',
          'Broken Arabic text in designs because the software does not join letters or set right-to-left direction properly.',
          'Hashtags translated literally instead of researched in Arabic.',
          'Ignoring Arabic search terms in SEO: people search differently in Arabic and English.',
        ] },
      ] },
      { h2: 'A simple process', blocks: [
        { ol: [
          'Write the brief once, then write Arabic and English copy separately from it.',
          'Have a native speaker from the target market review the Arabic.',
          'Check every design with Arabic text before publishing.',
          'Research hashtags and search terms in Arabic for each country.',
        ] },
      ] },
    ],
    faqs: [
      { q: 'Should brands in Jordan post in Arabic or English?', a: 'Usually both. Many audiences in Jordan read both languages, but Arabic posts in a local voice tend to feel closer to everyday conversation.' },
      { q: 'Is Modern Standard Arabic right for social media?', a: 'It works for formal brands and multi-country campaigns, but dialect usually feels more natural for social media in a single market.' },
      { q: 'Does MAS MENA write content in Arabic?', a: 'Yes. Every MAS MENA plan includes copy in Arabic and English, written in local dialects rather than translated.' },
    ],
    sources: [],
    related: ['social-media-agency-amman', 'seo-digital-marketing-jordan', 'social-media-platforms-jordan'],
  },
  {
    slug: 'fmcg-product-launch-jordan',
    h1: 'How to launch a food or drink product in Jordan: a marketing checklist',
    dek: 'A strong food or drink launch in Jordan combines four things: packaging and product photography that stand out on shelf and on phones, short video and creator content to build awareness, sampling and activations so people taste the product, and retail and e-commerce support so they can buy it. Plan them together, starting about three months before the launch date.',
    published: D, updated: D, readMinutes: 7,
    image: { src: P + 'super-design-3.webp', alt: 'Super Drink packaging, website and brand designs by MAS MENA', w: 1200, h: 675 },
    sections: [
      { h2: 'Three months before launch', blocks: [
        { ul: [
          'Lock the brand identity and packaging, in Arabic and English.',
          'Shoot product photography and short videos for every flavour.',
          'Plan the launch idea, budget and which cities and retailers come first.',
          'Shortlist creators who match your buyers.',
        ] },
      ] },
      { h2: 'Launch month', blocks: [
        { ul: [
          'Teaser posts and creator content in the two weeks before the product reaches shelves.',
          'Sampling and activations where your buyers already are: malls, universities, gyms and events.',
          'Branded vehicles, merchandise and point-of-sale material in stores.',
          'Paid social to amplify the best-performing posts.',
        ] },
      ] },
      { h2: 'After launch', blocks: [
        { ul: [
          'Track sales by store and city alongside reach and engagement.',
          'Keep the content flowing with a monthly social media plan.',
          'Use 3D product videos or new shoots for each new flavour.',
          'Plan seasonal moments such as Ramadan and summer.',
        ] },
      ] },
      { h2: 'Examples from MAS MENA', blocks: [
        { p: 'MAS MENA built the [full brand for Super Drink](/case-study-super-drink), from identity and cans to merchandise, branded vehicles and a website; produced a [TV commercial for Wild Tiger](/case-study-wild-tiger) energy drink; and created a [3D product video for Chupa Chups Sparkling](/case-study-chupa-chups). If your launch includes an online store, see our [Shopify development work in Jordan](/ecommerce-shopify-jordan).' },
      ] },
    ],
    faqs: [
      { q: 'How early should we start marketing a new drink?', a: 'About three months before it reaches shelves, so packaging, photography, videos and creator content are ready for launch week.' },
      { q: 'Is sampling worth it for a new drink?', a: 'Sampling lets people taste the product, which content alone cannot do. It works best when it is filmed and shared on social media too.' },
      { q: 'Has MAS MENA launched drink brands?', a: 'Yes. MAS MENA has worked with drink brands including Super Drink, Wild Tiger, Chupa Chups Sparkling, Serene, Mr. King and Iced Chai Karak.' },
    ],
    sources: [
      { title: 'Super Drink case study', url: 'https://masmena.com/case-study-super-drink' },
      { title: 'Wild Tiger case study', url: 'https://masmena.com/case-study-wild-tiger' },
      { title: 'Chupa Chups Sparkling case study', url: 'https://masmena.com/case-study-chupa-chups' },
    ],
    related: ['content-production-amman', 'experiential-marketing-jordan', 'ramadan-marketing-plan-2027'],
  },
];

export const articleBySlug = (s: string) => ARTICLES.find((a) => a.slug === s);
export const ARTICLE_ROUTES = routes.articles;
