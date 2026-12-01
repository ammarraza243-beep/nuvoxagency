/* ============================================================
   PORTFOLIO PROJECTS
   Each project gets its own page at  yoursite.com/#work/<slug>
   Put its images and videos in  assets/work/<slug>/
   Full guide: HOW-TO-ADD-PROJECTS.md
   ============================================================

   COPY THIS TEMPLATE FOR A REAL PROJECT (remove the leading // )

   {
     slug: 'orbit-coffee',                 // used in the link; lowercase, hyphens, no spaces
     client: 'Orbit Coffee',               // shown on the card and as the big title
     industry: 'Food & Beverage',          // shown on the "Industries" tab
     services: ['Branding', 'Photography'],// also builds the filter buttons
     year: 2026,
     type: 'Client',                       // 'Client', 'Concept' or 'Self-initiated' (non-client work gets a label)
     cover: 'assets/work/orbit-coffee/cover.webp',     // 4:5 image works best on the card
     // cover: { video: 'assets/work/orbit-coffee/cover.mp4', poster: 'assets/work/orbit-coffee/cover.webp' },
     summary: 'One or two sentences: what you made and why it mattered.',
     challenge: 'What the client needed and what stood in the way.',
     approach: 'How you solved it: research, ideas, the direction you chose and why.',
     deliverables: ['Logo system', 'Brand guidelines', 'Packaging', '30 social posts'],
     results: [['+40%', 'Instagram engagement in 3 months'], ['3 weeks', 'From brief to launch']], // real numbers only
     gallery: [
       { src: 'assets/work/orbit-coffee/01.webp', alt: 'Logo on cup', wide: true },
       { src: 'assets/work/orbit-coffee/02.webp', alt: 'Packaging', caption: 'Bean bag packaging' },
       { src: 'assets/work/orbit-coffee/03.webp', alt: 'Menu board' },
       { video: 'assets/work/orbit-coffee/04.mp4', poster: 'assets/work/orbit-coffee/04.webp', wide: true }
     ],
     quote: { text: 'Nuvox understood us from day one.', name: 'Sara Khan', role: 'Founder, Orbit Coffee' },
     link: 'https://orbitcoffee.com',      // optional live site
     art: ['rings', '#f4c542', '#1b1206', '#e2552d'] // optional: pattern used when there is no cover image
   },
*/

(() => {
  /* Sample entries so the layout is visible before real work is added.
     They are hidden when showPlaceholders is false in js/config.js. */
  const sample = (slug, client, industry, services, year, art) => ({
    slug, client, industry, services, year, art, placeholder: true, type: 'Sample',
    summary: `Sample case study for ${client}. Replace this with one or two sentences on what you made and why it mattered.`,
    challenge: 'Describe what the client needed, who their audience is and what stood in the way.',
    approach: 'Walk through your process: research, moodboards, sketches, the directions you explored and the one you chose.',
    deliverables: services.concat(['Guidelines', 'Launch assets']),
    results: [['00%', 'Your key result'], ['0 weeks', 'Brief to launch']],
    gallery: [],
    quote: null
  });

  window.NUVOX_PROJECTS = [
    {
      slug: 'burrak-organization',
      client: 'Burrak Organization',
      industry: 'Non-profit · Religious education',
      services: ['Social Media', 'Videography', 'Motion Graphics'],
      year: '2022 – Present',
      type: 'Client',
      cover: { src: 'assets/work/burrak-organization/post-01.jpg', alt: 'Quran verse post from Surah As-Sajdah with mosque and open Quran illustration' },
      heroFit: 'contain', // portrait image: shown at real size over a blurred backdrop
      galleryColumns: 3,
      summary: 'Four years running the daily Urdu content of a religious non-profit, growing its page from 7K to 40K followers with recognisable post series and one-minute reels.',
      challenge: 'Burrak teaches Islam in Urdu to an audience that mostly scrolls on a phone. Long lectures and dense text did not hold attention on the feed, and the page needed content that felt respectful, read clearly on a small screen and was unmistakably Burrak.',
      approach: 'We built recurring formats so followers know what a post is at a glance: a branded “Fiqhi Masail” Q&A series with a fixed blue-and-white layout, Quran and hadith posts set on atmospheric photography, a separate visual language for occasions like Muharram, and short reels cut from lectures with bold Urdu calligraphic titles and an English line for non-Urdu readers, all published on a fixed daily schedule.',
      deliverables: ['Fiqhi Masail post series', 'Quran & hadith posts', 'Occasion campaigns', 'Short-form reels', 'Urdu title typography', 'Daily content calendar'],
      results: [['7K → 40K', 'Page followers'], ['5.7×', 'Audience growth'], ['4 years', 'Ongoing partnership']],
      gallery: [
        { src: 'assets/work/burrak-organization/post-03.jpg', alt: 'Fiqhi Masail Q&A post in Arabic and Urdu with Burrak branding', caption: 'Fiqhi Masail: branded Q&A series' },
        { video: 'assets/work/burrak-organization/reel-01.mp4', alt: 'Short lecture reel with Urdu title', caption: 'Daily reels cut from lectures' },
        { src: 'assets/work/burrak-organization/post-02.jpg', alt: 'Hadith post with desert town illustration', caption: 'Occasion post with its own visual language' }
        // Add more here; higher-resolution originals (1080px wide or more) will look sharper.
      ],
      quote: null,      // e.g. { text: '…', name: 'Name', role: 'Role, Burrak Organization' }
      link: 'https://www.facebook.com/burrak.org',
      art: ['rings', '#7fd3ee', '#06263a', '#ffffff']
    },
    {
      slug: 'easy-parwaz',
      client: 'Easy Parwaz Travel & Tours',
      industry: 'Travel & Umrah',
      services: ['Social Media'],
      year: '',
      type: 'Client',
      cover: { src: 'assets/work/easy-parwaz/cover.jpg', alt: 'Have a Safe Umrah Trip post with an aircraft and the Kaaba' },
      heroFit: 'contain',
      galleryColumns: 2,
      summary: 'Social media posts for a travel and Umrah agency: rate cards, travel updates and greetings in English and Urdu, all in one recognisable sky-blue look.',
      challenge: 'A travel agency posts often: prices, Umrah updates and greetings for Islamic and national days. Without a system, every post looks different and the brand gets lost in the feed.',
      approach: 'We built one frame for every post: the Easy Parwaz logo at the top, a sky-and-clouds backdrop that ties everything to air travel, and a fixed contact strip at the bottom. Inside that frame each post gets its own image and English or Urdu type, from B2B transport rate tables to Iqbal Day and Jummah Mubarak greetings.',
      deliverables: ['Post template', 'B2B rate cards', 'Umrah update posts', 'Occasion posts', 'English & Urdu typography'],
      results: [],
      gallery: [
        { src: 'assets/work/easy-parwaz/transport-rates.jpg', alt: 'B2B Umrah transport rate table with vehicles', caption: 'B2B transport rate card', wide: true },
        { src: 'assets/work/easy-parwaz/umrah-update.jpg', alt: 'Umrah update post in Urdu', caption: 'Umrah update (Urdu)' },
        { src: 'assets/work/easy-parwaz/mothers-day.jpg', alt: 'Happy Mother Day written in clouds behind a plane', caption: 'Mother’s Day' },
        { src: 'assets/work/easy-parwaz/iqbal-day.jpg', alt: 'Iqbal Day post with Urdu calligraphy', caption: 'Iqbal Day' },
        { src: 'assets/work/easy-parwaz/jummah-mubarak.jpg', alt: 'Jummah Mubarak post with Faisal Mosque', caption: 'Jummah Mubarak' }
      ],
      quote: null,
      art: ['blob', '#4aa3ff', '#0b2a4a', '#ffffff']
    },
    {
      slug: 'ibtaal-fragrance',
      client: 'Ibtaal Fragrance',
      industry: 'Perfume & Fragrance',
      services: ['Social Media'],
      year: 2026,
      type: 'Client',
      cover: { src: 'assets/work/ibtaal/blue-diamond.jpg', alt: 'Blue Diamond perfume bottle with a 1999 rupees price badge' },
      heroFit: 'contain',
      galleryColumns: 3,
      summary: 'A relaunch campaign for a Pakistani perfume brand: a moody teaser, then one launch post per fragrance, each with its own world built around the bottle.',
      challenge: 'Ibtaal was coming back with five fragrances at one launch price. Every post had to sell a scent people cannot smell through a screen, while still reading as one brand in the feed.',
      approach: 'We opened with a black-and-white teaser, “Ibtaal Fragrance is coming back”. Each launch post then gives the bottle a backdrop that matches the scent: deep blue crystal for Blue Diamond, red theatre curtains for Velvet Rush, a night city for Infinity, green marble for Urban Virtue and dark copper for Dark Turffle. The logo, social icons, the 1999-rupee price badge and the website line stay in the same place on every post.',
      deliverables: ['Relaunch teaser', '5 product launch posts', 'Price and offer badge', 'Post layout system'],
      results: [],
      gallery: [
        { src: 'assets/work/ibtaal/teaser.jpg', alt: 'Ibtaal Fragrance is coming back teaser in black and white', caption: 'Relaunch teaser' },
        { src: 'assets/work/ibtaal/velvet-rush.jpg', alt: 'Velvet Rush bottle in front of red curtains', caption: 'Velvet Rush' },
        { src: 'assets/work/ibtaal/infinity.jpg', alt: 'Infinity bottle over a night city', caption: 'Infinity' },
        { src: 'assets/work/ibtaal/urban-virtue.jpg', alt: 'Urban Virtue bottle on green marble', caption: 'Urban Virtue' },
        { src: 'assets/work/ibtaal/dark-turffle.jpg', alt: 'Dark Turffle bottle on a copper background', caption: 'Dark Turffle' },
        { src: 'assets/work/ibtaal/blue-diamond.jpg', alt: 'Blue Diamond bottle with blue crystal backdrop', caption: 'Blue Diamond' }
      ],
      quote: null,
      link: 'https://www.facebook.com/ibtaalfragrance',
      art: ['rings', '#c9a46a', '#111111', '#ffffff']
    },
    {
      slug: 'desi-tadka',
      client: 'Desi Tadka',
      industry: 'Restaurant',
      services: ['Social Media'],
      year: '',
      type: 'Client',
      cover: { src: 'assets/work/desi-tadka/lunch-special.jpg', alt: 'Chicken Mandi lunch special post for $9.99' },
      heroFit: 'contain',
      galleryColumns: 4,
      summary: 'A weekly specials campaign for a Desi restaurant in Schaumburg, Illinois: one bold post for each day’s deal, built to be read in a second on a phone.',
      challenge: 'The restaurant runs a different offer almost every day of the week. Customers needed to see the dish, the deal and the day at a glance, and recognise Desi Tadka in the feed every time.',
      approach: 'We gave every special the same structure: the logo at the top, a big dish photo, the deal in large type and a coloured day badge such as Tuesday Special or Saturday Special. The address, phone and website sit in the same strip at the bottom of each post. Green, red and white tie the series to the brand.',
      deliverables: ['Lunch special post', 'Weekly day-special series', 'Buy-one-get-one offers', 'Post template'],
      results: [],
      gallery: [
        { src: 'assets/work/desi-tadka/sunday-rolls.jpg', alt: 'Sunday special: buy one get one free rolls', caption: 'Sunday rolls' },
        { src: 'assets/work/desi-tadka/tuesday-biryani.jpg', alt: 'Tuesday special: chicken biryani', caption: 'Tuesday biryani' },
        { src: 'assets/work/desi-tadka/wednesday-chinese.jpg', alt: 'Wednesday special: buy any Chinese dish get another free', caption: 'Wednesday Chinese' },
        { src: 'assets/work/desi-tadka/saturday-mandi.jpg', alt: 'Saturday special: chicken mandi', caption: 'Saturday mandi' }
      ],
      quote: null,
      art: ['tiles', '#e23b2e', '#0f3d1f', '#ffffff']
    },
    {
      slug: 'hungry-pizza',
      client: 'huNgry',
      industry: 'Pizza restaurant',
      services: ['Branding', 'Social Media'],
      year: 2025,
      type: 'Client',
      cover: { src: 'assets/work/hungry/logo.jpg', alt: 'huNgry logo, Bite the Hunger, on yellow' },
      heroFit: 'contain',
      galleryColumns: 2,
      summary: 'Launch identity and opening campaign for huNgry, a pizza takeaway and delivery brand: logo, menus, an in-store menu stand and the posts that announced the opening.',
      challenge: 'A new pizza place needed to look established from its first day: a name people remember, a menu that is easy to order from, and an opening offer that gets people through the door.',
      approach: 'We built the logo around a bold red N inside “huNgry”, with a pizza slice and the hand-written line “Bite the Hunger”. Yellow, red and white run through everything. The same look carries the printed menu, a tall menu stand with clear Large, Medium and Small prices, a 20% off takeaway and delivery offer, and the opening post for 25 July 2025.',
      deliverables: ['Logo', 'Printed menu', 'Menu stand', 'Offer poster', 'Opening announcement'],
      results: [],
      gallery: [
        { src: 'assets/work/hungry/menu.jpg', alt: 'huNgry printed pizza menu with prices', caption: 'Printed menu' },
        { src: 'assets/work/hungry/menu-stand.jpg', alt: 'Tall huNgry menu stand', caption: 'In-store menu stand' },
        { src: 'assets/work/hungry/opening.jpg', alt: 'Opening Friday 25th July 2025, 20% off', caption: 'Opening post' },
        { src: 'assets/work/hungry/offer.jpg', alt: '20% off takeaway and delivery poster', caption: 'Offer poster' }
      ],
      quote: null,
      art: ['rings', '#d62828', '#f6b80d', '#ffffff']
    },
    {
      slug: 'digimads',
      client: 'Digi Mads',
      industry: 'Digital marketing agency',
      services: ['Social Media'],
      year: '',
      type: 'Client',
      cover: { src: 'assets/work/digimads/reach.jpg', alt: 'Advance your digital marketing reach with Digimads post' },
      heroFit: 'contain',
      galleryColumns: 3,
      summary: 'Social media posts for a digital marketing agency, selling its services with bold red-and-black visuals and short, confident headlines.',
      challenge: 'A marketing agency has to prove it can market itself. Its feed needed to explain a long list of services and stand out among other agencies saying similar things.',
      approach: 'We used a dark grid background with one red focal image per post: a rising graph, a red chess king, a megaphone. Each headline makes one point, such as “Your brand is king”, and the services post works like a settings panel with every service switched on. A Google search mock-up and a numbered trends post add useful, shareable content between the sales posts.',
      deliverables: ['Service posts', 'Brand awareness posts', 'Educational carousel posts', 'Post template'],
      results: [],
      gallery: [
        { src: 'assets/work/digimads/services.jpg', alt: 'Our services list styled as switches', caption: 'Services' },
        { src: 'assets/work/digimads/brand-is-king.jpg', alt: 'Red chess king: your brand is king', caption: 'Your brand is king' },
        { src: 'assets/work/digimads/trends.jpg', alt: '3 key marketing trends post', caption: 'Marketing trends' },
        { src: 'assets/work/digimads/brand-viral.jpg', alt: 'Megaphone: we make your brand viral', caption: 'Brand viral' },
        { src: 'assets/work/digimads/google-rankings.jpg', alt: 'Google search mock-up about rankings', caption: 'Google rankings' },
        { src: 'assets/work/digimads/reach.jpg', alt: 'Rising red graph: advance your digital marketing reach', caption: 'Digital reach' }
      ],
      quote: null,
      art: ['bars', '#e0141e', '#0b0b0b', '#ffffff']
    },
    sample('orbit-coffee', 'Orbit Coffee', 'Food & Beverage', ['Branding', 'Photography'], 2026, ['rings', '#f4c542', '#1b1206', '#e2552d']),
    sample('pulse-fitness', 'Pulse Fitness', 'Health', ['Social Media', 'Motion Graphics'], 2026, ['bars', '#d7ff3a', '#0b0b0b', '#fff']),
    sample('lumen-bank', 'Lumen Bank', 'Fintech', ['UI/UX', 'Branding'], 2025, ['dots', '#ffffff', '#1a2cff', '#fff']),
    sample('atlas-outdoor', 'Atlas Outdoor', 'Retail', ['Photography', 'Videography'], 2025, ['tiles', '#f1ece1', '#23402e', '#c9602f']),
    sample('kite-air', 'Kite Air', 'Travel', ['Motion Graphics', 'Videography'], 2026, ['blob', '#ff5fa2', '#10112b', '#52e0ff']),
    sample('fable-books', 'Fable Books', 'Publishing', ['Branding', 'Social Media'], 2025, ['tiles', '#111', '#f0c9d4', '#111']),
    sample('nova-health', 'Nova Health', 'Healthcare', ['UI/UX'], 2026, ['rings', '#27d3a2', '#06201b', '#fff']),
    sample('mint-studio', 'Mint Studio', 'Fashion', ['Motion Graphics', 'Social Media'], 2025, ['dots', '#101010', '#9df0c9', '#101010']),
    sample('hexa-labs', 'Hexa Labs', 'Technology', ['UI/UX', 'Branding'], 2026, ['bars', '#ffffff', '#e8442e', '#111'])

    /* Add your real projects here, above or below the samples, separated by commas. */
  ];
})();
