/* ============================================================
   NUVOX SITE SETTINGS — edit these values, nothing else needed.
   Leave a value as '' to hide that item on the site.
   ============================================================ */
window.NUVOX_CONFIG = {
  email: 'hello@nuvoxagency.com',

  /* Contact form. 'web3forms' = free form service that emails each enquiry to you (works on GitHub Pages).
     Paste the access key from your Web3Forms dashboard below. Without a key the form opens the visitor's email app. */
  formEndpoint: 'web3forms',
  web3formsKey: '5000264a-937f-4bf1-a24b-c04d08b656b1',

  /* WhatsApp number in international format, digits only, e.g. '923001234567' */
  whatsapp: '923391351111',
  whatsappText: '+92 339 1351111',

  /* Booking link, e.g. 'https://calendly.com/nuvox/intro-call' */
  calendly: '',

  /* City / country shown on the contact page, e.g. 'Karachi, Pakistan — working worldwide' */
  location: '',

  /* Social profiles: paste full URLs. Empty ones are hidden. */
  socials: {
    LinkedIn: '',
    Instagram: 'https://www.instagram.com/nuvoxagency/',
    Behance: '',
    Dribbble: ''
  },

  /* Numbers shown next to "Clients" on the Work screen (the client count is added automatically).
     Keep these true: update them as you grow. */
  workStats: [
    ['2', 'countries'],
    ['40K+', 'audience grown'],
    ['2022', 'working since']
  ],

  /* Team screen.
     founders: name, title and round photo.
       focus = where the face is ('left% top%'), zoom = how close the crop is (1 = whole photo).
     team: the card shown after the founders. */
  founders: [
    { name: 'Syed Amar', role: ['Google Ads Specialist', 'Meta Ads and SMM'], photo: 'assets/team/syed-amar-avatar.svg', focus: '50% 48%', zoom: 1.3 },
    { name: 'Ali Abbas', role: ['Professional Graphic Designs', 'E-Com Specialist'], photo: 'assets/team/ali-abbas-avatar.svg', focus: '50% 48%', zoom: 1.3 }
  ],
  team: {
    title: 'Our Team Members', text: 'Click to meet the team',
    /* Hidden until the card above is clicked. Full names (first + last) look best. */
    members: [
      { name: 'Ali', role: ['Automation Expert', 'n8n, Zapier & AI workflows'] },
      { name: 'Murtaza', role: ['Web Developer', 'Shopify & WordPress sites'] },
      { name: 'Hussain', role: ['Video Editor', 'Reels, ads & motion graphics'] },
      { name: 'Afra', role: ['SEO & Content Writer', 'Copy, blogs & UGC scripts'] }
    ]
  },

  /* The sample projects in js/projects.js are marked placeholder: true.
     Set this to false once you have added your real projects,
     BEFORE you share the site with anyone. */
  showPlaceholders: false
};
