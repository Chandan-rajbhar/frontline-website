import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import PageHero from '../components/PageHero';

const SWAG_30_SLIDES = Array.from({ length: 31 }, (_, i) => i + 1)
  .filter((n) => n !== 4 && n !== 27)
  .map((n) =>
    n === 1
      ? 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/1-1-scaled.png'
      : `https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/${n}-scaled.png`
  );

const CATALOG_61_SLIDES = Array.from({ length: 61 }, (_, i) => {
  const num = String(i + 1).padStart(4, '0');
  return `https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/Frontline-swag-72-1-1_page-${num}.jpg`;
});

const SWAG_FAQS = [
  {
    q: 'Can everything be customized?',
    a: 'Yes! From hats, shirts, and hoodies to tumblers, bags, and promotional gear, we customize each item with your logo, badge, or artwork.',
  },
  {
    q: 'Do I need a design to start?',
    a: 'No. Send us your logo, sketch, or idea and our team will prepare digital mockups at no charge.',
  },
  {
    q: 'Are there minimum order quantities?',
    a: 'Minimums vary depending on the apparel or merchandise item—contact us for exact details on your product.',
  },
  {
    q: 'How long does production take?',
    a: 'Turnaround times are fast and depend on item type and order size.',
  },
  {
    q: 'Do you offer bulk pricing?',
    a: 'Yes, we offer competitive volume pricing for departments, events, and organizations.',
  },
];

export default function Swag() {
  const [slide30, setSlide30] = useState(0);
  const [slide61, setSlide61] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="w-full">
      <PageHero
        h1="SWAG"
        h2="CUSTOM SWAG & MERCHANDISE"
        bgImage="https://www.frontlinecoinsusa.com/wp-content/uploads/2026/06/Untitled-design-6.webp"
      />

      {/* Section 1: Intro */}
      <section className="w-full bg-white px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1250px] mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="font-oswald text-[42px] md:text-[56px] font-normal text-[#4b5320] mb-6">
              Custom Swag &amp; Branded Merchandise
            </h2>
            <div className="space-y-4 font-sans text-[17px] text-[#353434] leading-[1.7] mb-8">
              <p>
                Beyond custom challenge coins and badges, Frontline Coins USA offers a full lineup
                of custom swag and branded merchandise built for departments, teams, events, and
                businesses.
              </p>
              <p>
                From custom apparel—shirts, hats, and hoodies—to everyday promotional gear, every
                piece is tailored to showcase your identity with pride.
              </p>
              <p>
                With free design assistance and fast production, outfitting your team or fundraiser
                has never been easier.
              </p>
            </div>
            <Link to="/get-a-quote" className="fl-btn-gold w-[220px] h-[52px]">
              GET A QUOTE
            </Link>
          </div>
          <div className="flex-1 flex justify-center">
            <img
              src="https://www.frontlinecoinsusa.com/wp-content/uploads/2026/06/Untitled-design-38-1024x576.webp"
              alt="Custom Swag & Branded Merchandise"
              className="w-full max-w-[600px] h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Custom Swag */}
      <section className="w-full bg-[#343916] text-white px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1150px] mx-auto">
          <h2 className="font-oswald text-[42px] md:text-[56px] font-normal text-[#ffcd01] mb-6">
            Custom Swag
          </h2>
          <div className="space-y-4 font-sans text-[17px] text-[#f0f0f0] leading-[1.7]">
            <p>
              Explore our custom swag options and full digital catalog below. Whether you’re
              planning a department event, community fundraiser, or corporate giveaway, we help you
              create merchandise people actually want to wear and use.
            </p>
            <p>
              Browse our featured items and catalog pages to find inspiration, then request a free
              quote to get started.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: 30-Slide Featured Swag Carousel */}
      <section className="w-full bg-[#f0f0f0] px-6 md:px-[71.25px] py-[60px]">
        <div className="max-w-[900px] mx-auto">
          <h3 className="font-oswald text-[32px] text-[#4b5320] text-center mb-6 uppercase">
            Featured Custom Swag ({slide30 + 1} / {SWAG_30_SLIDES.length})
          </h3>
          <div className="relative bg-white shadow-lg aspect-[4/3] flex items-center justify-center overflow-hidden">
            <img
              src={SWAG_30_SLIDES[slide30]}
              alt={`Swag item ${slide30 + 1}`}
              className="w-full h-full object-contain"
            />
            <button
              type="button"
              onClick={() =>
                setSlide30((p) => (p - 1 + SWAG_30_SLIDES.length) % SWAG_30_SLIDES.length)
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={() => setSlide30((p) => (p + 1) % SWAG_30_SLIDES.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 4: 61-Slide Catalog Carousel */}
      <section className="w-full bg-white px-6 md:px-[71.25px] py-[60px]">
        <div className="max-w-[900px] mx-auto">
          <h3 className="font-oswald text-[32px] text-[#4b5320] text-center mb-6 uppercase">
            Swag Catalog Page {slide61 + 1} of {CATALOG_61_SLIDES.length}
          </h3>
          <div className="relative bg-[#f7f7f7] shadow-lg aspect-[3/4] max-h-[650px] mx-auto flex items-center justify-center overflow-hidden">
            <img
              src={CATALOG_61_SLIDES[slide61]}
              alt={`Swag Catalog Page ${slide61 + 1}`}
              className="w-full h-full object-contain"
            />
            <button
              type="button"
              onClick={() =>
                setSlide61((p) => (p - 1 + CATALOG_61_SLIDES.length) % CATALOG_61_SLIDES.length)
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={() => setSlide61((p) => (p + 1) % CATALOG_61_SLIDES.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 5: FAQs */}
      <section className="w-full bg-[#1b252f] px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1050px] mx-auto">
          <h2 className="font-oswald text-[42px] md:text-[58px] font-normal text-[#ffcd01] mb-8">
            FAQs
          </h2>
          <div className="space-y-3">
            {SWAG_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between px-6 py-4 text-left bg-[#253240] text-[#ffcd01]"
                  >
                    <span className="font-oswald text-[21px] font-bold">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 py-4 bg-white">
                      <p className="font-sans text-[17px] text-[#0c0b0b]">{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="w-full bg-[#343916] px-6 py-[71.25px] text-center">
        <Link to="/get-a-quote" className="fl-btn-gold w-[240px] h-[52px]">
          GET A QUOTE
        </Link>
      </section>
    </div>
  );
}
