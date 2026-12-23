export const ASSETS = {
  headerLogo:
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/03/Frontline-Coins-USA-updated-logo-6-2048x1389.png.webp',
  footerLogo:
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/03/Frontline-Coins-USA-updated-logo-6-1536x1042.png.webp',
  headerCamoBg:
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/06/Untitled-design-3.webp',
  heroBg:
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/Gemini_Generated_Image_6d3r26d3r26d3r26-scaled.png',
  heroGallery: [
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/Gemini_Generated_Image_p7wsu9p7wsu9p7ws-1536x1536.png.webp',
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/Gemini_Generated_Image_utotanutotanutot-1536x1536.png.webp',
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/Gemini_Generated_Image_air43qair43qair4.png',
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/Gemini_Generated_Image_4kzn2a4kzn2a4kzn.png',
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/Gemini_Generated_Image_xbd1v4xbd1v4xbd1.png',
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/Gemini_Generated_Image_bgf64zbgf64zbgf6.png',
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/Gemini_Generated_Image_31wqao31wqao31wq.png',
  ],
  section6Img:
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/Untitled-design-2-1024x576.png.webp',
  clientBadges: Array.from(
    { length: 12 },
    (_, i) =>
      `https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/${i + 1}-300x300.png.webp`
  ),
  carouselPhotos: [
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/473049733_615663534317844_5481933631803395549_n-1.jpg.webp',
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/476034837_626008753260399_3332266062755804045_n.jpg.webp',
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/475507183_626017413259533_6645306951961461470_n.jpg.webp',
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/473364033_615663634317834_7000702805520460579_n.jpg.webp',
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/473232119_615663410984523_3840258917273989715_n.jpg.webp',
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/473223926_615663510984513_352407185112621552_n.jpg.webp',
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/473271890_615663867651144_4993573660922022414_n.jpg.webp',
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/473077003_615663407651190_5980433823626981339_n.jpg.webp',
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/473254496_615663434317854_451196726534176024_n.jpg.webp',
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/473110549_615663810984483_6702004388762882324_n.jpg.webp',
  ],
  processImages: [
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/Untitled-design-7-1024x853.png',
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/Untitled-design-6-1024x853.png',
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/656200372_18435446149141703_1221742400611785549_n-1024x1024.webp',
    'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/655182541_18092478464042803_5634981387445329226_n-1024x1024.webp',
  ],
};

export const PORTFOLIO_DROPDOWN = [
  { label: 'Custom Challenge Coins', to: '/custom-challenge-coins/' },
  { label: 'Trail Badges', to: '/custom-trail-badges/' },
  { label: 'Custom Police, Fire & EMS Badges', to: '/custom-police-fire-ems-badges/' },
  { label: 'Custom Bottle Openers', to: '/custom-bottle-openers/' },
  { label: 'Custom Keychains', to: '/custom-keychains/' },
  { label: 'Custom Poker Chips', to: '/custom-poker-chips/' },
  { label: 'Custom Lapel Pins', to: '/custom-lapel-pins/' },
  { label: 'Custom Medals', to: '/custom-medals/' },
];

export const NAV_ITEMS = [
  { label: 'HOME', to: '/' },
  { label: 'ABOUT US', to: '/about-us-custom-coin-experts/' },
  { label: 'SERVICES', to: '/custom-challenge-coins-services/' },
  { label: 'SHOP', to: '/shop-challenge-coins/' },
  { label: 'SWAG', to: '/custom-swag-merchandise/' },
  { label: 'TESTIMONIALS', to: '/frontline-coins-usa-reviews/' },
  { label: 'FAQ', to: '/custom-coin-faqs/' },
  { label: 'PORTFOLIO', to: '/custom-coin-portfolio/', children: PORTFOLIO_DROPDOWN },
  { label: 'BLOG', to: '/blog/' },
  { label: 'GET A QUOTE', to: '/get-a-quote' },
  { label: 'CONTACT', to: '/contact-frontline-coins-usa/' },
];

export const CATEGORY_CARDS_ROW_1 = [
  {
    title: 'Challenge Coins',
    to: '/custom-challenge-coins/',
    bg: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/5.png',
    titleColor: '#f0f0f0',
    fontSize: '35px',
  },
  {
    title: 'Lapel Pins',
    to: '/custom-lapel-pins/',
    bg: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/6.png',
    titleColor: '#ffffff',
    fontSize: '36px',
  },
  {
    title: 'Law Enforcement Badges',
    to: '/custom-police-fire-ems-badges/',
    bg: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/4.png',
    titleColor: '#ffffff',
    fontSize: '35px',
  },
  {
    title: 'Key Chains',
    to: '/custom-keychains/',
    bg: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/7.png',
    titleColor: '#ffffff',
    fontSize: '35px',
  },
];

export const CATEGORY_CARDS_ROW_2 = [
  {
    title: 'Medals',
    to: '/custom-medals/',
    bg: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/3.png',
    titleColor: '#ffffff',
    fontSize: '35px',
  },
  {
    title: 'Bottle Openers',
    to: '/custom-bottle-openers/',
    bg: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/1.png',
    titleColor: '#ffffff',
    fontSize: '35px',
  },
  {
    title: 'Trail / Vehicle Badges',
    to: '/custom-trail-badges/',
    bg: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/8.png',
    titleColor: '#ffffff',
    fontSize: '35px',
  },
  {
    title: 'Poker Chips',
    to: '/custom-poker-chips/',
    bg: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/Untitled-design-28.png',
    titleColor: '#ffffff',
    fontSize: '35px',
  },
];

export const VALUE_CARDS = [
  {
    title: 'Law Enforcement Owned & Operated',
    body: 'We understand the importance of detail, accuracy, and meaning because we come from the communities we serve. That experience is reflected in every product we create.',
  },
  {
    title: 'Free Design Changes — No Risk',
    body: 'We don’t limit your creativity. You’ll receive unlimited design revisions until your coin or badge is exactly how you want it.',
  },
  {
    title: 'No Mold Fees — More Value',
    body: 'We eliminate unnecessary upfront costs so you can focus your budget on what matters—your final product.',
  },
  {
    title: 'Fast Production You Can Count On',
    body: 'Deadlines matter. Whether it’s for an event, fundraiser, or recognition ceremony, we deliver quickly without sacrificing quality.',
  },
  {
    title: 'Craftsmanship That Stands Out',
    body: 'Every product is made with attention to detail, durability, and finish—ensuring it looks as good years from now as it does the day you receive it.',
  },
];

export const HOME_FAQS = [
  {
    q: 'Do I need a finished design to get started?',
    a: 'No. Even a rough idea or reference image is enough. We handle the full design process for you.',
  },
  {
    q: 'Are design changes really free?',
    a: 'Yes. We offer unlimited design revisions at no cost.',
  },
  {
    q: 'Do you charge mold or setup fees?',
    a: 'No. We do not charge mold fees—ever.',
  },
  {
    q: 'How fast is production?',
    a: 'Production times vary by order, but we are known for fast, reliable turnaround.',
  },
  {
    q: 'Who do you work with?',
    a: 'We work with nonprofits, law enforcement, fire departments, EMS, military groups, businesses, and individuals across the U.S.',
  },
  {
    q: 'Can these be used for fundraising?',
    a: 'Absolutely. Custom challenge coins are one of the most effective fundraising tools available.',
  },
];
