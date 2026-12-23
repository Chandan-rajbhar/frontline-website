import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import PageHero from '../components/PageHero';

const SERVICE_CARDS = [
  {
    title: 'Custom Challenge Coins',
    desc: 'Perfect for fundraising, recognition, and commemorative events. Designed with precision and built to last.',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/20220521_110505-scaled-1-768x1024.jpg.webp',
  },
  {
    title: 'Trail Badges',
    desc: 'Ideal for outdoor groups, organizations, and collectors looking for unique, detailed designs.',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/20220721_083950-scaled-1-768x1024.jpg.webp',
  },
  {
    title: 'Police, Fire, EMS & Security Badges',
    desc: 'Crafted with accuracy and professionalism, reflecting the honor and responsibility behind each role.',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/20220707_104457-scaled-1-768x1024.jpg.webp',
  },
  {
    title: 'Custom Patches',
    desc: 'Great for uniforms, teams, and organizations looking to build identity and visibility.',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/product-3-1-768x1024.jpg.webp',
  },
  {
    title: 'Bottle Openers & Keychains',
    desc: 'Functional and collectible items that double as effective promotional tools.',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/gator3-3-scaled-1-768x1024.jpg.webp',
  },
  {
    title: 'Medals & Poker Chips',
    desc: 'Perfect for events, competitions, and recognition programs.',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/02-767x1024.jpeg.webp',
  },
  {
    title: 'Lapels, Pins & Custom Apparel',
    desc: 'Expand your brand with additional custom merchandise designed to stand out.',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/pins4-2-scaled-1-768x1024.jpg.webp',
  },
];

const SERVICES_FAQS = [
  {
    q: 'Do I need artwork to get started?',
    a: 'No. Send us a sketch, reference photo, or idea and our team will create your custom design from scratch.',
  },
  {
    q: 'Are design revisions really unlimited?',
    a: 'Yes! We offer free unlimited design revisions until your proof is 100% approved.',
  },
  {
    q: 'Do you charge mold or setup fees?',
    a: 'No. We never charge mold fees or hidden setup fees.',
  },
  {
    q: 'How long does production take?',
    a: 'Production times vary by product and quantity, but we are known for fast, dependable turnaround.',
  },
  {
    q: 'What types of customers do you work with?',
    a: 'We work with law enforcement, fire departments, EMS, military units, nonprofits, businesses, clubs, and individuals nationwide.',
  },
];

export default function Services() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="w-full">
      <PageHero
        h1="SERVICES"
        h2="CUSTOM CHALLENGE COINS SERVICES"
        bgImage="https://www.frontlinecoinsusa.com/wp-content/uploads/2026/06/Untitled-design-5.webp"
      />

      {/* Section 1: Intro */}
      <section className="w-full bg-white px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1250px] mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="font-oswald text-[42px] md:text-[56px] font-normal text-[#4b5320] leading-[1.12] mb-6">
              Custom Coins &amp; Fundraising Solutions
            </h2>
            <div className="space-y-4 font-sans text-[17px] text-[#353434] leading-[1.7] mb-8">
              <p>
                At Frontline Coins USA, we provide high-quality custom products designed to
                represent your mission, brand, or cause with precision and purpose.
              </p>
              <p>
                From challenge coins and badges to patches and promotional items, every product we
                create is built with attention to detail, durability, and meaning.
              </p>
              <p>
                With free unlimited design changes, no mold fees, and fast production, we make it
                easy to bring your ideas to life—without added cost or complexity.
              </p>
            </div>
            <Link to="/get-a-quote" className="fl-btn-gold w-[220px] h-[52px]">
              GET A QUOTE
            </Link>
          </div>
          <div className="flex-1 flex justify-center">
            <img
              src="https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/Untitled-design-2-1024x576.png.webp"
              alt="Custom Coins & Fundraising Solutions"
              className="w-full max-w-[600px] h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Our Custom Services */}
      <section className="w-full bg-[#343916] text-white px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1150px] mx-auto">
          <h2 className="font-oswald text-[42px] md:text-[56px] font-normal text-[#ffcd01] mb-6">
            Our Custom Services
          </h2>
          <div className="space-y-4 font-sans text-[17px] text-[#f0f0f0] leading-[1.7]">
            <p>
              We specialize in crafting custom challenge coins, badges, patches, and branded
              merchandise for organizations, nonprofits, first responders, and businesses across the
              country.
            </p>
            <p>
              Every project is handled with personalized attention to ensure your final product
              accurately reflects your group’s identity, standards, and pride.
            </p>
            <p>
              You don’t need a finished design—we handle everything from concept to completion.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Why Custom Products Matter */}
      <section className="w-full bg-[#f0f0f0] px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1150px] mx-auto">
          <h2 className="font-oswald text-[40px] md:text-[54px] font-normal text-[#4b5320] mb-4">
            Why Custom Products Matter
          </h2>
          <p className="font-sans text-[17px] text-[#353434] mb-4">
            Custom coins, badges, and merchandise serve a lasting purpose beyond ordinary
            promotional items:
          </p>
          <ul className="list-disc pl-6 space-y-2 font-sans text-[17px] text-[#353434] mb-5">
            <li>Achievement and recognition</li>
            <li>Team identity and pride</li>
            <li>Fundraising efforts and community support</li>
            <li>Brand visibility and long-term engagement</li>
          </ul>
          <p className="font-sans text-[17px] text-[#353434]">
            Whether you’re honoring service or raising funds for a cause, our products are built to
            leave a lasting impression.
          </p>
        </div>
      </section>

      {/* Section 4: 7 Service Cards */}
      <section className="w-full bg-[#4b5320] px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_CARDS.map((card) => (
            <div key={card.title} className="bg-white overflow-hidden shadow-md flex flex-col">
              <div className="h-[260px] w-full overflow-hidden bg-gray-100">
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1">
                <h3 className="font-oswald text-[26px] font-normal text-[#4b5320] mb-3">
                  {card.title}
                </h3>
                <p className="font-sans text-[16px] text-[#404040] leading-[1.6]">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: FAQs */}
      <section className="w-full bg-[#1b252f] px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1050px] mx-auto">
          <h2 className="font-oswald text-[42px] md:text-[58px] font-normal text-[#ffcd01] mb-8">
            FAQs
          </h2>
          <div className="space-y-3">
            {SERVICES_FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={faq.q} className="bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between px-6 py-4 text-left bg-[#253240] text-[#ffcd01]"
                  >
                    <span className="font-oswald text-[22px] font-bold">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 py-4 bg-white">
                      <p className="font-sans text-[17px] text-[#0c0b0b] leading-[1.65]">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Bottom CTAs */}
      <section className="w-full bg-[#343916] px-6 py-[71.25px] text-center">
        <div className="max-w-[900px] mx-auto">
          <h2 className="font-oswald text-[40px] md:text-[54px] font-normal text-white mb-6">
            Get Started with Frontline Coins USA
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link to="/contact-frontline-coins-usa/" className="fl-btn-gold w-[230px] h-[52px]">
              CONTACT US
            </Link>
            <Link to="/get-a-quote" className="fl-btn-gold w-[240px] h-[52px]">
              GET A FREE QUOTE
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
