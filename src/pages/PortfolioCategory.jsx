import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import {
  PORTFOLIO_PAGES,
  PORTFOLIO_HERO_BG,
  PORTFOLIO_CTA_BG,
  WHY_CHOOSE_CARDS,
} from '../data/portfolioData';

export default function PortfolioCategory({ categoryKey }) {
  const page = PORTFOLIO_PAGES[categoryKey];
  const [lightboxIdx, setLightboxIdx] = useState(null);

  if (!page) return null;

  return (
    <div className="w-full">
      <PageHero h1={page.h1} h2="PORTFOLIO" bgImage={PORTFOLIO_HERO_BG} />

      {/* Intro Section */}
      <section className="w-full bg-white px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1100px] mx-auto text-center">
          <h2 className="font-oswald text-[40px] md:text-[56px] font-normal text-[#4b5320] mb-5">
            {page.introHeading}
          </h2>
          <p className="font-sans text-[17px] text-[#353434] leading-[1.75] mb-8">
            {page.introCopy}
          </p>
          <Link to="/get-a-quote" className="fl-btn-gold w-[220px] h-[52px]">
            GET A QUOTE
          </Link>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="w-full bg-[#f0f0f0] px-6 md:px-[71.25px] py-[60px]">
        <div className="max-w-[1320px] mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {page.images.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group aspect-square bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={src}
                alt={`${page.h1} ${idx + 1}`}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </button>
          ))}
        </div>
      </section>

      {/* Extra Content Sections (where applicable) */}
      {page.extraSections.length > 0 && (
        <section className="w-full bg-white px-6 md:px-[71.25px] py-[71.25px]">
          <div className="max-w-[1100px] mx-auto space-y-10">
            {page.extraSections.map((sec) => (
              <div key={sec.heading}>
                <h2 className="font-oswald text-[34px] md:text-[44px] font-normal text-[#4b5320] mb-3">
                  {sec.heading}
                </h2>
                <p className="font-sans text-[17px] text-[#353434] leading-[1.7]">{sec.body}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Why Choose Frontline Coins USA */}
      <section className="w-full bg-[#343916] px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1250px] mx-auto">
          <h2 className="font-oswald text-[38px] md:text-[52px] font-normal text-[#ffcd01] text-center mb-10">
            Why Choose Frontline Coins USA
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {WHY_CHOOSE_CARDS.map((card) => (
              <div key={card.title} className="bg-[#f0f0f0] p-5">
                <h3 className="font-oswald text-[22px] text-[#4b5320] mb-2">{card.title}</h3>
                <p className="font-sans text-[15px] text-[#404040] leading-[1.6]">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section
        className="w-full bg-cover bg-center py-[85px] px-6 text-center"
        style={{
          backgroundImage: `linear-gradient(rgba(12, 11, 11, 0.65), rgba(12, 11, 11, 0.72)), url("${PORTFOLIO_CTA_BG}")`,
        }}
      >
        <div className="max-w-[900px] mx-auto">
          <h2 className="font-oswald text-[40px] md:text-[54px] font-normal text-white mb-6">
            Ready to Create Your Custom Design?
          </h2>
          <Link to="/get-a-quote" className="fl-btn-gold w-[240px] h-[52px]">
            GET A QUOTE
          </Link>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            className="absolute top-5 right-5 text-white hover:text-[#ffcd01]"
          >
            <X className="w-8 h-8" />
          </button>
          <button
            type="button"
            onClick={() =>
              setLightboxIdx((p) => (p - 1 + page.images.length) % page.images.length)
            }
            className="absolute left-4 text-white hover:text-[#ffcd01]"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>
          <img
            src={page.images[lightboxIdx]}
            alt={`${page.h1} ${lightboxIdx + 1}`}
            className="max-h-[85vh] max-w-[90vw] object-contain"
          />
          <button
            type="button"
            onClick={() => setLightboxIdx((p) => (p + 1) % page.images.length)}
            className="absolute right-4 text-white hover:text-[#ffcd01]"
          >
            <ChevronRight className="w-10 h-10" />
          </button>
        </div>
      )}
    </div>
  );
}
