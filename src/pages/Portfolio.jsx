import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';

const PORTFOLIO_CATEGORIES = [
  {
    title: 'CUSTOM CHALLENGE COIN',
    to: '/custom-challenge-coins/',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/5.png.webp',
  },
  {
    title: 'CUSTOM TRAIL BADGES',
    to: '/custom-trail-badges/',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/8.png.webp',
  },
  {
    title: 'POLICE, FIRE & EMS BADGES',
    to: '/custom-police-fire-ems-badges/',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/4.png.webp',
  },
  {
    title: 'CUSTOM BOTTLE OPENERS',
    to: '/custom-bottle-openers/',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/1.png.webp',
  },
  {
    title: 'CUSTOM KEYCHAINS',
    to: '/custom-keychains/',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/7.png.webp',
  },
  {
    title: 'CUSTOM POKER CHIPS',
    to: '/custom-poker-chips/',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/Untitled-design-28.png.webp',
  },
  {
    title: 'CUSTOM LAPEL PINS',
    to: '/custom-lapel-pins/',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/6.png.webp',
  },
  {
    title: 'CUSTOM MEDALS',
    to: '/custom-medals/',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/3.png.webp',
  },
];

export default function Portfolio() {
  return (
    <div className="w-full">
      <PageHero
        h1="PORTFOLIO"
        h2="CUSTOM COIN PORTFOLIO"
        bgImage="https://www.frontlinecoinsusa.com/wp-content/uploads/2026/06/Untitled-design-5.webp"
      />

      {/* Section 1: Intro */}
      <section className="w-full bg-white px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1250px] mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="font-oswald text-[42px] md:text-[56px] font-normal text-[#4b5320] mb-6">
              Our Custom Work Portfolio
            </h2>
            <div className="space-y-4 font-sans text-[17px] text-[#353434] leading-[1.7] mb-8">
              <p>
                Every custom coin, badge, and product we create tells a story of service, pride,
                and community.
              </p>
              <p>
                Explore our portfolio to see the craftsmanship, detail, and variety of finishes we
                deliver for organizations across the nation.
              </p>
              <p>
                If you see a style you like, reach out and our design team will bring your custom
                concept to life.
              </p>
            </div>
            <Link to="/contact-frontline-coins-usa/" className="fl-btn-gold w-[220px] h-[52px]">
              CONTACT US
            </Link>
          </div>
          <div className="flex-1 flex justify-center">
            <img
              src="https://www.frontlinecoinsusa.com/wp-content/uploads/2026/06/Portfolio-image-1024x768-1.webp"
              alt="Frontline Coins Portfolio"
              className="w-full max-w-[540px] h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Explore */}
      <section className="w-full bg-[#343916] text-white px-6 md:px-[71.25px] py-[60px] text-center">
        <div className="max-w-[1000px] mx-auto">
          <h2 className="font-oswald text-[40px] md:text-[56px] font-normal text-[#ffcd01] mb-4">
            Explore Our Custom Creations
          </h2>
          <p className="font-sans text-[17px] text-[#f0f0f0]">
            Select any category below to view custom examples and inspiration for your next order.
          </p>
        </div>
      </section>

      {/* Section 3: 8 Category Cards */}
      <section className="w-full bg-[#343916] px-6 md:px-[71.25px] pb-[71.25px]">
        <div className="max-w-[1300px] mx-auto">
          <h2 className="font-oswald text-[40px] md:text-[54px] font-normal text-white text-center mb-10">
            Portfolio
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <div key={cat.title} className="bg-white overflow-hidden flex flex-col">
                <div className="h-[260px] bg-[#f7f7f7] overflow-hidden">
                  <img
                    src={cat.img}
                    alt={cat.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between items-center text-center">
                  <h3 className="font-oswald text-[22px] text-[#4b5320] mb-4">{cat.title}</h3>
                  <Link to={cat.to} className="fl-btn-gold w-full h-[44px]">
                    SEE MORE
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 & 5 */}
      <section className="w-full bg-[#f0f0f0] px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1150px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-oswald text-[36px] md:text-[46px] font-normal text-[#4b5320] mb-4">
              Craftsmanship You Can See
            </h2>
            <ul className="list-disc pl-6 space-y-2 font-sans text-[17px] text-[#353434] mb-4">
              <li>Crisp 2D &amp; 3D sculpted relief detail</li>
              <li>Durable antique, polished, and dual-plated finishes</li>
              <li>Custom edge cuts, numbering, and vibrant enamel fills</li>
              <li>Heavyweight, collectible feel built to last</li>
            </ul>
            <p className="font-sans text-[17px] text-[#353434]">
              Every item is inspected to ensure it meets our highest standards before delivery.
            </p>
          </div>
          <div>
            <h2 className="font-oswald text-[36px] md:text-[46px] font-normal text-[#4b5320] mb-4">
              Who We’ve Worked With
            </h2>
            <ul className="list-disc pl-6 space-y-2 font-sans text-[17px] text-[#353434] mb-6">
              <li>Law Enforcement &amp; Sheriff Departments</li>
              <li>Fire Departments &amp; EMS Agencies</li>
              <li>Military Units &amp; Veteran Organizations</li>
              <li>Nonprofits &amp; Charity Fundraisers</li>
              <li>Off-Road &amp; Outdoor Trail Clubs</li>
              <li>Businesses, Schools &amp; Community Groups</li>
            </ul>
            <Link to="/contact-frontline-coins-usa/" className="fl-btn-gold w-[220px] h-[52px]">
              CONTACT US
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
