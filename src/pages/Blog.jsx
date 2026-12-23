import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import PageHero from '../components/PageHero';

const BLOG_POSTS = [
  {
    id: 'plating-options',
    title: 'CHALLENGE COIN PLATING OPTIONS: ANTIQUE VS. POLISHED FINISHES',
    date: 'December 18, 2026',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/12/image-4-300x171.jpeg.webp',
    excerpt:
      'Choosing between antique and polished plating changes how your challenge coin’s artwork, contrast, and 3D detail stand out.',
    content:
      'When designing a custom challenge coin, plating is one of the most important visual choices you will make. Antique finishes (antique brass, antique silver, antique copper) darken recessed areas to make fine 3D lettering and badges pop with classic, timeless contrast. Polished finishes (high-polish gold, silver, black nickel) offer a mirror-like shine that pairs cleanly with vibrant soft or hard enamel colors.',
  },
  {
    id: 'fire-department-anniversary',
    title: 'FIRE DEPARTMENT ANNIVERSARY CHALLENGE COINS: A PLANNING GUIDE FOR YOUR STATION',
    date: 'December 18, 2026',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/12/frontline-blog-2-hero-1-300x171.jpg.webp',
    excerpt:
      'Planning a station anniversary coin? Learn how to incorporate Maltese crosses, apparatus numbers, and founding dates.',
    content:
      'Fire department anniversary coins celebrate decades of service, sacrifice, and brotherhood. Start by gathering your station’s founding year, Maltese cross emblem, apparatus or ladder numbers, and motto. Our design team turns your rough notes into a detailed digital proof with free unlimited revisions and zero mold fees.',
  },
  {
    id: 'sizes-and-thickness',
    title: 'CHALLENGE COIN SIZES AND THICKNESS: HOW TO CHOOSE THE RIGHT SPECIFICATIONS',
    date: 'December 14, 2026',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/12/20261207_164342-300x294.jpg',
    excerpt:
      'Compare 1.75", 2", 2.25", and 2.5" coin diameters and 3mm vs 3.5mm thickness to find the ideal weight and feel.',
    content:
      'Most custom challenge coins range from 1.75 inches to 2.5 inches in diameter, with 2 inches being the most popular standard for law enforcement and military units. Pairing a 2-inch coin with 3.5mm thickness gives it a substantial, authoritative weight in the hand while leaving plenty of room for intricate emblems and edge text.',
  },
  {
    id: 'custom-police-patches',
    title: 'CUSTOM POLICE PATCHES: EMBROIDERED VS. PVC AND HOW TO ORDER THE RIGHT STYLE',
    date: 'December 10, 2026',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/12/frontline-blog-3-hero-300x171.jpg.webp',
    excerpt:
      'Understand the durability, texture, and uniform suitability of embroidered vs. PVC police patches.',
    content:
      'Embroidered patches offer traditional stitched texture ideal for dress uniforms and classic department crests. PVC patches are waterproof, weather-resistant, and allow crisp micro-detail for tactical gear, outer carriers, and K9 units. We help departments choose the best backing—sew-on, iron-on, or hook-and-loop.',
  },
  {
    id: 'custom-race-medals',
    title: 'HOW TO ORDER CUSTOM RACE MEDALS FOR A 5K, 10K OR MARATHON',
    date: 'December 2, 2026',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/3.png',
    excerpt:
      'Create memorable finisher medals with custom ribbons, cutouts, and event branding for your next charity run.',
    content:
      'Finisher medals turn a 5K, 10K, or charity marathon into a keepsake runners display for years. With custom die-cut shapes, full-color printed lanyards, and zero mold fees, Frontline Coins USA makes ordering custom race medals simple and budget-friendly.',
  },
  {
    id: 'custom-military-coin-guide',
    title: 'CUSTOM MILITARY CHALLENGE COIN GUIDE',
    date: 'December 1, 2026',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/5.png',
    excerpt:
      'A complete guide to unit pride, commander’s coins, edge options, and ordering for military units.',
    content:
      'Military challenge coins carry deep tradition across every branch. From unit crests and deployment dates to serialized numbering and rope-cut edges, our team works closely with unit leaders to craft coins that honor service and camaraderie.',
  },
];

const SETS_APART = [
  'Free Design Changes',
  'No Mold Fees — No Hidden Costs',
  'Fast Production You Can Count On',
  'Law Enforcement Owned & Operated',
  'Nationwide & Worldwide Service',
];

export default function Blog() {
  const [activePost, setActivePost] = useState(null);

  return (
    <div className="w-full">
      <PageHero
        h1="Blog"
        h2="CUSTOM COIN EXPERTS"
        bgImage="https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/about-hero-image.jpg"
      />

      <section className="w-full bg-white px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1250px] mx-auto">
          <h2 className="font-oswald text-[42px] md:text-[56px] font-normal text-[#4b5320] text-center mb-12">
            Welcome to the Frontline Coins USA Blog
          </h2>

          {/* 6 Blog Post Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                className="border border-gray-200 bg-white flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="h-[200px] bg-gray-100 overflow-hidden">
                    <img
                      src={post.img}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="font-sans text-[13px] text-gray-500 mb-2">{post.date}</p>
                    <h3 className="font-oswald text-[21px] text-[#4b5320] leading-snug mb-3">
                      {post.title}
                    </h3>
                    <p className="font-sans text-[15px] text-[#404040] leading-[1.6]">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    className="font-oswald text-[15px] uppercase text-[#4b5320] hover:text-[#ffcd01] font-semibold"
                  >
                    Read More »
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="max-w-[950px] mx-auto text-center space-y-4 font-sans text-[17px] text-[#353434] mb-8">
            <p>
              Our blog shares practical tips, design inspiration, and ordering guides for custom
              challenge coins, badges, patches, and event medals.
            </p>
            <p>
              Ready to start your own custom project? Request a free quote and digital proof today.
            </p>
            <div className="pt-4">
              <Link to="/get-a-quote" className="fl-btn-gold w-[220px] h-[52px]">
                GET A QUOTE
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="w-full bg-[#343916] px-6 md:px-[71.25px] py-[71.25px] text-center">
        <div className="max-w-[1250px] mx-auto">
          <h2 className="font-oswald text-[40px] md:text-[54px] font-normal text-white mb-10">
            What Sets Us Apart
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
            {SETS_APART.map((title) => (
              <div key={title} className="bg-[#f0f0f0] p-6 flex items-center justify-center">
                <h3 className="font-oswald text-[22px] text-[#4b5320]">{title}</h3>
              </div>
            ))}
          </div>
          <Link to="/contact-frontline-coins-usa/" className="fl-btn-gold w-[220px] h-[52px]">
            CONTACT US
          </Link>
        </div>
      </section>

      {activePost && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white max-w-[700px] w-full p-6 md:p-8 relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setActivePost(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={activePost.img}
              alt={activePost.title}
              className="w-full h-[260px] object-cover mb-5"
            />
            <p className="font-sans text-[13px] text-gray-500 mb-2">{activePost.date}</p>
            <h3 className="font-oswald text-[28px] text-[#4b5320] mb-4">{activePost.title}</h3>
            <p className="font-sans text-[17px] text-[#353434] leading-[1.7] mb-6">
              {activePost.content}
            </p>
            <Link
              to="/get-a-quote"
              onClick={() => setActivePost(null)}
              className="fl-btn-gold w-[220px] h-[48px]"
            >
              GET A QUOTE
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
