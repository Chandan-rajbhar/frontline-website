const BASE_07 = 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/07/';
export const PORTFOLIO_HERO_BG =
  'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/06/Untitled-design-6.webp';
export const PORTFOLIO_CTA_BG =
  'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/Gemini_Generated_Image_wd1nrcwd1nrcwd1n.png';

export const WHY_CHOOSE_CARDS = [
  {
    title: 'Free Design Changes',
    desc: 'Unlimited artwork revisions at no charge until every detail is right.',
  },
  {
    title: 'No Mold Fees',
    desc: 'Zero upfront mold or setup fees on your custom order.',
  },
  {
    title: 'Fast Production',
    desc: 'Quick, reliable turnaround to meet your event or ceremony deadline.',
  },
  {
    title: 'Law Enforcement Owned & Operated',
    desc: 'We understand the pride, detail, and meaning behind every piece.',
  },
  {
    title: 'Personalized Service',
    desc: 'Dedicated support from initial concept through final delivery.',
  },
];

export const PORTFOLIO_PAGES = {
  'custom-challenge-coins': {
    h1: 'CUSTOM CHALLENGE COINS',
    introHeading: 'Built with Precision and Purpose',
    introCopy:
      'Challenge coins are our specialty, and they represent everything Frontline Coins USA stands for—precision, purpose, and pride. For generations, these coins have carried deep meaning, symbolizing unity, achievement, and belonging within the groups that hold them. When you place a custom coin in someone’s hand, you’re giving them more than metal; you’re giving them a lasting reminder of a moment, a mission, or a shared commitment. That’s why we approach every coin we create with the same level of care and attention to detail.',
    images: Array.from({ length: 100 }, (_, i) => `${BASE_07}${i + 1}.jpg`),
    extraSections: [],
  },
  'custom-trail-badges': {
    h1: 'CUSTOM TRAIL BADGES',
    introHeading: 'Adventure Captured in Metal',
    introCopy:
      'Custom Trail badges hold a special place in the world of custom metalwork, capturing outdoor adventure, club pride, and memorable trails in durable, collectible form.',
    images: [
      `${BASE_07}1-4.jpg`,
      `${BASE_07}2-4.jpg`,
      `${BASE_07}3-4.jpg`,
      `${BASE_07}4-3.jpg`,
      `${BASE_07}5-3.jpg`,
      `${BASE_07}6-4.jpg`,
      `${BASE_07}7-4.jpg`,
    ],
    extraSections: [
      {
        heading: 'Who Trail Badges Are For',
        body: 'What makes trail badges so appealing is their versatility—ideal for off-road clubs, overland groups, vehicle builds, hiking organizations, and outdoor events.',
      },
      {
        heading: 'Customization That Rewards Creativity',
        body: 'Because they’re highly detailed and often unusually shaped, trail badges allow custom cutouts, raised 3D relief, bold enamel colors, and weather-resistant finishes.',
      },
      {
        heading: 'Our Free Design Process',
        body: 'Getting started is simple and completely free. Send us your sketch or club logo and we will create a custom digital proof with unlimited revisions and no mold fees.',
      },
    ],
  },
  'custom-police-fire-ems-badges': {
    h1: 'CUSTOM POLICE, FIRE & EMS BADGES',
    introHeading: 'Accuracy That Honors Service',
    introCopy:
      'When it comes to badges for police, fire, EMS, and security professionals, accuracy is not optional—it’s everything. These badges represent authority, responsibility, and the trust placed in the men and women who wear them. A single detail out of place can diminish the honor a badge is meant to convey. That’s why Frontline Coins USA approaches every badge with the utmost precision, professionalism, and respect for the departments and individuals they represent.',
    images: [
      '12-3.jpg',
      '13-3.jpg',
      '14-3.jpg',
      '15-2.jpg',
      '16-2.jpg',
      '17-2.jpg',
      '18-2.jpg',
      '19-2.jpg',
      '20-2.jpg',
      '21-2.jpg',
      '22-2.jpg',
      '1-7.jpg',
      '2-7.jpg',
      '3-7.jpg',
      '4-6.jpg',
      '5-6.jpg',
      '6-5.jpg',
      '7-5.jpg',
      '8-3.jpg',
      '9-3.jpg',
      '10-3.jpg',
      '11-3.jpg',
    ].map((f) => `${BASE_07}${f}`),
    extraSections: [],
  },
  'custom-bottle-openers': {
    h1: 'CUSTOM BOTTLE OPENERS',
    introHeading: 'Function Meets Promotion',
    introCopy:
      'Custom bottle openers combine everyday utility with standout custom metalwork, turning your department crest, brand logo, or event emblem into a keepsake people use again and again.',
    images: Array.from({ length: 14 }, (_, i) => `${BASE_07}${i + 1}.png`),
    extraSections: [
      {
        heading: 'Ideal for Fundraising and Giveaways',
        body: 'Durable, functional, and collectible, custom bottle openers are a proven favorite for charity fundraisers, unit reunions, breweries, and promotional events.',
      },
      {
        heading: 'Customization Options',
        body: 'Choose from coin-style bottle openers, custom die-cut shapes, antique or polished plating, magnetic backs, and full-color enamel.',
      },
      {
        heading: 'Easy, Cost-Free Design',
        body: 'Share your idea or logo and receive free digital artwork proofs with unlimited revisions and zero mold fees.',
      },
    ],
  },
  'custom-keychains': {
    h1: 'CUSTOM KEYCHAINS',
    introHeading: 'Everyday Visibility for Your Brand',
    introCopy:
      'Custom keychains keep your organization’s emblem, motto, or brand in your supporters’ hands every single day.',
    images: ['1-8.jpg', '2-8.jpg', '3-8.jpg', '4-7.jpg', '5-7.jpg'].map((f) => `${BASE_07}${f}`),
    extraSections: [
      {
        heading: 'Reach and Value',
        body: 'Affordable to produce in bulk and easy to distribute, custom keychains deliver lasting visibility for fundraisers, departments, and businesses.',
      },
      {
        heading: 'Customization Options',
        body: 'Customize size, shape, 2D or 3D relief, enamel colors, spinning centers, and heavy-duty split rings or clasps.',
      },
      {
        heading: 'Our Free Design Process',
        body: 'Send us a rough sketch or logo and our designers will craft a custom proof with unlimited free changes.',
      },
    ],
  },
  'custom-poker-chips': {
    h1: 'CUSTOM POKER CHIPS',
    introHeading: 'A Creative Way to Stand Out',
    introCopy:
      'Custom poker chips offer a bold, memorable alternative to traditional business cards, event tokens, and promotional giveaways.',
    images: ['1-9.jpg', '2-9.jpg', '3-9.jpg'].map((f) => `${BASE_07}${f}`),
    extraSections: [
      {
        heading: 'More Than Gaming Pieces',
        body: 'Widely used for charity poker nights, unit drink tokens, fundraising events, and commemorative collectibles.',
      },
      {
        heading: 'Customization Options',
        body: 'Full-color edge-to-edge printing, dual-sided designs, custom rim colors, and crisp logo reproduction.',
      },
      {
        heading: 'Explore Your Design for Free',
        body: 'Get started with a free digital proof and unlimited revisions before production begins.',
      },
    ],
  },
  'custom-lapel-pins': {
    h1: 'CUSTOM LAPEL PINS',
    introHeading: 'Small Products, Big Impact',
    introCopy:
      'Custom lapel pins deliver sharp, recognizable detail in a compact form—perfect for dress uniforms, years-of-service recognition, and awareness campaigns.',
    images: ['1-10.jpg', '2-10.jpg', '3-10.jpg', '4-8.jpg', '5-8.jpg'].map(
      (f) => `${BASE_07}${f}`
    ),
    extraSections: [
      {
        heading: 'Versatile Uses',
        body: 'Ideal for police, fire, EMS, corporate recognition, community events, and commemorative trading.',
      },
      {
        heading: 'Customization Options',
        body: 'Available in soft enamel, hard enamel, die-struck metal, and custom shapes with butterfly clutch or magnetic backings.',
      },
      {
        heading: 'Durable, Detailed Craftsmanship',
        body: 'Every pin is crafted for clean lines, rich color, and long-lasting wear.',
      },
    ],
  },
  'custom-medals': {
    h1: 'CUSTOM MEDALS',
    introHeading: 'Celebrate Achievement',
    introCopy:
      'Custom medals honor dedication, competition, and milestone achievements with substantial weight and timeless presentation.',
    images: [
      '1-11.jpg',
      '2-11.jpg',
      '3-11.jpg',
      '4-9.jpg',
      '5-9.jpg',
      '6-6.jpg',
      '7-6.jpg',
      '8-4.jpg',
      '9-4.jpg',
      '10-4.jpg',
      '11-4.jpg',
      '12-4.jpg',
      '13-4.jpg',
      '14-4.jpg',
      '15-3.jpg',
      '16-3.jpg',
    ].map((f) => `${BASE_07}${f}`),
    extraSections: [
      {
        heading: 'Where Medals Make an Impact',
        body: 'Perfect for 5K/10K charity races, marathons, department commendations, athletic tournaments, and academic honors.',
      },
      {
        heading: 'Customization Options',
        body: 'Choose custom die-cut shapes, 3D sculpted emblems, antique or polished plating, and custom-printed neck ribbons.',
      },
      {
        heading: 'Our Free Design Process',
        body: 'Share your event details and we will design your medal and ribbon proof for free—with no mold fees.',
      },
    ],
  },
};
