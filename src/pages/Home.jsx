import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import {
  ASSETS,
  CATEGORY_CARDS_ROW_1,
  CATEGORY_CARDS_ROW_2,
  VALUE_CARDS,
  HOME_FAQS,
} from '../data/siteData';

const HERO_CYLINDER_ITEMS = [...ASSETS.heroGallery, ...ASSETS.heroGallery];

function HeroCoverflow() {
  const [phase, setPhase] = useState(0);
  const rafRef = useRef(null);
  const lastTimeRef = useRef(null);
  const total = HERO_CYLINDER_ITEMS.length;
  const radius = 660;

  useEffect(() => {
    const speed = 0.22; // items per second
    const tick = (time) => {
      if (lastTimeRef.current !== null) {
        const dt = (time - lastTimeRef.current) / 1000;
        setPhase((prev) => (prev + dt * speed) % total);
      }
      lastTimeRef.current = time;
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [total]);

  return (
    <div
      className="relative w-full h-[300px] sm:h-[340px] lg:h-[370px] flex items-center justify-center select-none pointer-events-none"
      style={{ perspective: '820px' }}
    >
      <div
        className="relative w-full h-full flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {HERO_CYLINDER_ITEMS.map((src, idx) => {
          let d = (idx - phase) % total;
          if (d > total / 2) d -= total;
          if (d < -total / 2) d += total;

          const angleDeg = d * 24;
          if (Math.abs(angleDeg) > 88) return null;

          const angleRad = (angleDeg * Math.PI) / 180;
          const x = radius * Math.sin(angleRad);
          const z = radius * (1 - Math.cos(angleRad)) - 170;
          const rotateY = -angleDeg;

          return (
            <div
              key={`${src}-${idx}`}
              className="absolute w-[205px] h-[205px] sm:w-[235px] sm:h-[235px] lg:w-[255px] lg:h-[255px] overflow-hidden shadow-2xl"
              style={{
                transform: `translate3d(${x}px, 0px, ${z}px) rotateY(${rotateY}deg)`,
                zIndex: Math.round(10 + Math.abs(d) * 10),
              }}
            >
              <img
                src={src}
                alt={`Custom Challenge Coin ${(idx % ASSETS.heroGallery.length) + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Home() {
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCarouselIdx((prev) => (prev + 1) % ASSETS.carouselPhotos.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCarouselIdx((prev) => (prev - 1 + ASSETS.carouselPhotos.length) % ASSETS.carouselPhotos.length);
  };

  const nextSlide = () => {
    setCarouselIdx((prev) => (prev + 1) % ASSETS.carouselPhotos.length);
  };

  return (
    <div className="w-full overflow-hidden">
      {/* Section 1: Hero */}
      <section
        className="relative w-full min-h-[700px] lg:h-[900px] bg-cover bg-center flex flex-col justify-start pt-12 lg:pt-16 pb-16 overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(12, 11, 11, 0.45), rgba(12, 11, 11, 0.55)), url("${ASSETS.heroBg}")`,
        }}
      >
        <div className="relative z-20 max-w-[1330px] mx-auto w-full px-6 flex flex-col items-center text-center">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-oswald text-[48px] sm:text-[64px] lg:text-[82px] font-normal text-[#f0f0f0] leading-[1.08] uppercase tracking-normal"
          >
            FRONTLINE COINS USA
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2 font-oswald text-[18px] sm:text-[22px] lg:text-[24px] font-normal text-[#ffffff] max-w-[780px]"
          >
            Custom challenge coins with free design, no mold fees, and fast production.
          </motion.p>
        </div>

        {/* 3D Cylindrical Coverflow Coin Carousel */}
        <div className="relative z-10 w-full mt-4 lg:mt-6">
          <HeroCoverflow />
        </div>

        {/* SHOP NOW Button centered right below the center coin */}
        <div className="relative z-20 flex justify-center mt-4 lg:mt-6">
          <Link to="/shop-challenge-coins/" className="fl-btn-gold w-[285px] h-[52px]">
            SHOP NOW
          </Link>
        </div>

        {/* Angled bottom divider matching reference */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[44px] bg-[#343916] pointer-events-none"
          style={{ clipPath: 'polygon(0 100%, 100% 0, 100% 100%)' }}
        />
      </section>

      {/* Section 2: Federal Vendor Strip */}
      <section className="w-full bg-[#343916] min-h-[30px] flex items-center justify-center py-2 px-4 overflow-hidden">
        <div className="max-w-[1140px] w-full flex items-center justify-center gap-8 overflow-x-auto whitespace-nowrap">
          {[0, 1].map((i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 font-sans text-[15px] lg:text-[18px] text-[#ffffff]"
            >
              <span className="inline-block w-2 h-2 rounded-full bg-[#ffcd01]" />
              <span>A Verified and Approved Vendor for the U.S. Federal Government</span>
            </span>
          ))}
        </div>
      </section>

      {/* Section 3: Product Category Grid Row 1 */}
      <section className="w-full bg-[#343916] p-[28.5px]">
        <div className="max-w-[1383px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORY_CARDS_ROW_1.map((card) => (
            <Link
              key={card.title}
              to={card.to}
              className="group relative block h-[400px] w-full bg-cover bg-center overflow-hidden no-underline"
              style={{
                backgroundImage: `linear-gradient(to top, rgba(12,11,11,0.75) 0%, rgba(12,11,11,0.15) 60%), url("${card.bg}")`,
              }}
            >
              <div className="absolute inset-0 bg-black/15 group-hover:bg-black/35 transition-colors duration-300" />
              <div className="relative h-full flex items-end justify-center p-6 text-center">
                <h3
                  className="font-oswald font-normal leading-tight group-hover:text-[#ffcd01] transition-colors"
                  style={{ color: card.titleColor, fontSize: card.fontSize }}
                >
                  {card.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 4: Product Category Grid Row 2 */}
      <section className="w-full bg-[#343916] px-[28.5px] pb-[28.5px]">
        <div className="max-w-[1383px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORY_CARDS_ROW_2.map((card) => (
            <Link
              key={card.title}
              to={card.to}
              className="group relative block h-[400px] w-full bg-cover bg-center overflow-hidden no-underline"
              style={{
                backgroundImage: `linear-gradient(to top, rgba(12,11,11,0.75) 0%, rgba(12,11,11,0.15) 60%), url("${card.bg}")`,
              }}
            >
              <div className="absolute inset-0 bg-black/15 group-hover:bg-black/35 transition-colors duration-300" />
              <div className="relative h-full flex items-end justify-center p-6 text-center">
                <h3
                  className="font-oswald font-normal leading-tight group-hover:text-[#ffcd01] transition-colors"
                  style={{ color: card.titleColor, fontSize: card.fontSize }}
                >
                  {card.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 5: Impact Intro */}
      <section className="w-full bg-[#343916] px-6 md:px-[71.25px] pt-[71.25px] pb-[128.25px]">
        <div className="max-w-[1200px] mx-auto text-center">
          <h2 className="font-oswald text-[42px] md:text-[58px] lg:text-[72px] font-normal text-[#ffffff] leading-[1.12] mb-6">
            Custom Challenge Coins Made for Impact
          </h2>
          <p className="font-sans text-[17px] text-[#ffffff] leading-[1.7] max-w-[1000px] mx-auto">
            At Frontline Coins USA, we create high-quality custom challenge coins, badges, and
            branded products designed to represent what matters most—service, honor, and purpose.
            Whether you’re fundraising, recognizing achievement, or building team identity, we make
            the process simple, affordable, and completely tailored to you. With free design changes,
            no mold fees, and fast production, you get a seamless experience from start to
            finish—backed by a team that understands your mission.
          </p>
        </div>
      </section>

      {/* Section 6: Custom Coins & Fundraising Solutions */}
      <section className="w-full bg-[#ffffff] px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1300px] mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="font-oswald text-[42px] md:text-[56px] lg:text-[72px] font-normal text-[#4b5320] leading-[1.1] mb-6">
              Custom Coins &amp; Fundraising Solutions
            </h2>
            <p className="font-sans text-[17px] text-[#353434] leading-[1.7] mb-8">
              Custom challenge coins and badges are more than just products—they’re symbols of
              dedication, pride, and unity. From nonprofit fundraisers to law enforcement recognition
              pieces, these items carry real meaning. At Frontline Coins USA, we specialize in
              turning your ideas into professionally crafted designs. You don’t need design
              experience or a finished concept. Just send us a sketch, a reference image, or even a
              simple idea—we’ll take care of the rest. Our process is built around personalized
              service, ensuring every detail reflects your vision.
            </p>
            <Link
              to="/about-us-custom-coin-experts/"
              className="fl-btn-gold w-[220px] h-[52px]"
            >
              About us
            </Link>
          </div>
          <div className="flex-1 flex justify-center">
            <img
              src={ASSETS.section6Img}
              alt="Custom Coins & Fundraising Solutions"
              className="w-full max-w-[613px] h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* Section 7: Trust Banner Heading */}
      <section className="w-full bg-[#343916] px-6 md:px-[114px] pt-[114px] pb-[14.25px]">
        <div className="max-w-[1200px] mx-auto text-center">
          <h2 className="font-oswald text-[40px] md:text-[56px] lg:text-[72px] font-normal text-[#ffffff] leading-[1.12] mb-5">
            Built on Trust. Designed with Precision. Delivered Fast.
          </h2>
          <p className="font-sans text-[17px] font-normal text-[#ffffff] max-w-[900px] mx-auto leading-[1.65]">
            Choosing the right manufacturer matters. At Frontline Coins USA, we combine
            craftsmanship, experience, and customer-first service to deliver results you can rely
            on.
          </p>
        </div>
      </section>

      {/* Section 8: 5 Value Proposition Cards */}
      <section className="w-full bg-[#343916] px-6 md:px-[71.25px] pt-8 pb-[57px]">
        <div className="max-w-[1300px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {VALUE_CARDS.map((card) => (
            <div
              key={card.title}
              className="bg-[#f0f0f0] p-[16px] min-h-[320px] lg:min-h-[397px] flex flex-col justify-start"
            >
              <h3 className="font-oswald text-[24px] font-normal text-[#4b5320] leading-[1.25] mb-3">
                {card.title}
              </h3>
              <p className="font-sans text-[17px] text-[#404040] leading-[1.55]">{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 9: Badge / Client Logo Grid (12 square images) */}
      <section className="w-full bg-[#343916] px-6 pt-[28.5px] pb-[156.75px]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5 justify-items-center">
          {ASSETS.clientBadges.map((src, idx) => (
            <div key={src} className="w-[150px] h-[150px] lg:w-[205px] lg:h-[205px]">
              <img
                src={src}
                alt={`Frontline Coins Client Badge ${idx + 1}`}
                className="w-full h-full object-contain"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Section 10: Our Custom Products & Carousel */}
      <section className="w-full bg-[#495338] px-6 md:px-[114px] py-[114px]">
        <div className="max-w-[1220px] mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="font-oswald text-[42px] md:text-[58px] lg:text-[72px] font-normal text-[#4b5320] bg-[#fcf6eb]/90 inline-block px-3 py-1 mb-6 leading-[1.1]">
              Our Custom Products
            </h2>
            <p className="font-montserrat text-[18px] text-[#0c0b0b] leading-[1.7] mb-8">
              We offer a wide range of fully customizable products to meet your needs: Custom
              Challenge Coins, Trail Badges, Police, Fire, EMS &amp; Security Badges, Custom
              Patches, Medals &amp; Poker Chips, Keychains &amp; Bottle Openers, Labels &amp; Pins,
              Custom Apparel. Every item is designed with the same focus on quality craftsmanship
              and personalization.
            </p>
            <Link to="/custom-coin-portfolio/" className="fl-btn-gold w-[234px] h-[52px]">
              Our Portfolio
            </Link>
          </div>

          {/* 10-slide Carousel */}
          <div className="w-full lg:w-[440px] shrink-0">
            <div className="relative w-full aspect-square bg-[#343916] overflow-hidden shadow-lg">
              <img
                src={ASSETS.carouselPhotos[carouselIdx]}
                alt={`Custom Product Slide ${carouselIdx + 1}`}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/50 hover:bg-black/75 text-white flex items-center justify-center rounded-full"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/50 hover:bg-black/75 text-white flex items-center justify-center rounded-full"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div className="flex items-center justify-center gap-2 mt-4">
              {ASSETS.carouselPhotos.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => setCarouselIdx(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    idx === carouselIdx ? 'bg-[#ffcd01]' : 'bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 11: 4-Step Process */}
      <section className="w-full bg-[#4b5320] px-6 md:px-[71.25px] py-[80px]">
        <div className="max-w-[1535px] mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-oswald text-[36px] md:text-[48px] font-normal text-[#ffffff] leading-[1.15] mb-3">
              How Frontline Coins USA Can Help
            </h2>
            <p className="font-sans text-[17px] text-[#ffffff]">
              We’ve simplified the process so you can focus on your goal—not the logistics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
            {[
              {
                step: 'Step 1: Share Your Idea',
                desc: 'Send us a sketch, description, or inspiration images.',
                img: ASSETS.processImages[0],
              },
              {
                step: 'Step 2: We Design It',
                desc: 'Our team creates a custom design and works with you through unlimited revisions.',
                img: ASSETS.processImages[1],
              },
              {
                step: 'Step 3: Approve & Produce',
                desc: 'Once approved, we begin production using high-quality materials and precise methods.',
                img: ASSETS.processImages[2],
              },
              {
                step: 'Step 4: Delivered to You',
                desc: 'Your finished products arrive quickly, ready to be used, sold, or distributed.',
                img: ASSETS.processImages[3],
              },
            ].map((item, idx) => (
              <div key={item.step} className="flex flex-col items-center text-center">
                <div className="h-[240px] flex items-center justify-center mb-5">
                  <img
                    src={item.img}
                    alt={item.step}
                    className="max-h-[220px] w-auto object-contain"
                  />
                </div>
                <h3 className="font-oswald text-[26px] md:text-[30px] font-normal text-[#ffffff] mb-2">
                  {item.step}
                </h3>
                <p className="font-sans text-[17px] text-[#f0f0f0] leading-[1.6]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 12: FAQs */}
      <section className="w-full bg-[#1b252f] px-6 md:px-[142.5px] py-[114px]">
        <div className="max-w-[1150px] mx-auto">
          <h2 className="font-oswald text-[48px] md:text-[72px] font-normal text-[#4b5320] bg-[#ffffff] inline-block px-4 py-1 mb-10">
            FAQs
          </h2>
          <div className="space-y-4">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="bg-[#ffffff] border border-gray-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between px-6 py-5 bg-[#253240] text-left"
                  >
                    <span className="font-oswald text-[22px] md:text-[30px] font-bold text-[#ffcd01] pr-4">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-6 h-6 text-[#ffcd01] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 py-5 bg-[#ffffff]">
                      <p className="font-sans text-[17px] text-[#0c0b0b] leading-[1.65]">{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 13: Bottom CTA */}
      <section
        className="w-full bg-cover bg-center py-[71.25px] px-6"
        style={{
          backgroundImage: `linear-gradient(rgba(52, 57, 22, 0.88), rgba(52, 57, 22, 0.92)), url("${ASSETS.headerCamoBg}")`,
        }}
      >
        <div className="max-w-[1100px] mx-auto text-center">
          <h2 className="font-oswald text-[42px] md:text-[58px] lg:text-[72px] font-normal text-[#fbfbfb] leading-[1.12] mb-5">
            Start Your Custom Design Today
          </h2>
          <p className="font-sans text-[17px] text-[#ffffff] max-w-[820px] mx-auto leading-[1.65] mb-8">
            If you’re ready to create something meaningful, Frontline Coins USA is here to help.
            Get started with your free design today—no risk, no mold fees, and no hassle.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/get-a-quote" className="fl-btn-gold w-[272px] h-[52px]">
              Get a Quote
            </Link>
            <Link to="/contact-frontline-coins-usa/" className="fl-btn-gold w-[272px] h-[52px]">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
