import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import PageHero from '../components/PageHero';

const ABOUT_FAQS = [
  {
    q: 'Do I need a professional design to start?',
    a: 'No. Even a rough sketch, reference photo, or basic idea is enough. Our design team creates the artwork for you with free unlimited revisions.',
  },
  {
    q: 'Are there really no hidden fees?',
    a: 'Yes. We never charge mold fees, setup fees, or design revision fees—your quote reflects your order with complete transparency.',
  },
  {
    q: 'How involved can I be in the design process?',
    a: 'As involved as you want. You will receive digital proofs and can request unlimited changes until every detail is approved.',
  },
  {
    q: 'How long has Frontline Coins USA been in business?',
    a: 'Frontline Coins USA is a law enforcement owned and operated company dedicated to serving first responders, military units, nonprofits, and organizations nationwide.',
  },
  {
    q: 'Do you only work with law enforcement?',
    a: 'No. While we are law enforcement owned and operated, we proudly serve fire departments, EMS, military, nonprofits, businesses, schools, and individuals across the U.S.',
  },
];

export default function AboutUs() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="w-full">
      <PageHero
        h1="About"
        h2="CUSTOM COIN EXPERTS"
        bgImage="https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/about-hero-image.jpg"
      />

      {/* Section 1: Intro Section (White bg) */}
      <section className="w-full bg-[#ffffff] px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1250px] mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="font-oswald text-[40px] md:text-[56px] font-normal text-[#4b5320] leading-[1.12] mb-6">
              Welcome to Frontline Coins USA
            </h2>
            <div className="space-y-4 font-sans text-[17px] text-[#353434] leading-[1.7] mb-8">
              <p>
                At Frontline Coins USA, our mission is simple—create high-quality custom challenge
                coins, badges, and products that represent your vision with precision and purpose.
              </p>
              <p>
                As a law enforcement owned and operated company, we understand the meaning behind
                every design. Whether it’s a symbol of service, a fundraising effort, or a
                recognition piece, we approach every project with attention to detail and a
                commitment to getting it right.
              </p>
              <p>
                Challenge coins have a long-standing history dating back to World War I, where they
                were used to represent unity, accomplishment, and identity. Today, they continue to
                carry that same significance—and we’re proud to help bring those stories to life.
              </p>
            </div>
            <Link to="/get-a-quote" className="fl-btn-gold w-[220px] h-[52px]">
              GET A QUOTE
            </Link>
          </div>
          <div className="flex-1 flex justify-center">
            <img
              src="https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/Untitled-design-8-768x323.png.webp"
              alt="Frontline Coins USA"
              className="w-full max-w-[600px] h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Video Section (Dark olive bg) */}
      <section className="w-full bg-[#343916] px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[960px] mx-auto">
          <video
            controls
            className="w-full rounded-[6px] shadow-2xl bg-black"
            src="https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/0422.mp4"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </section>

      {/* Section 3: FAQs Section (Light gray/white bg) */}
      <section className="w-full bg-[#f0f0f0] px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1050px] mx-auto">
          <h2 className="font-oswald text-[42px] md:text-[58px] font-normal text-[#4b5320] mb-8">
            FAQs
          </h2>
          <div className="space-y-3">
            {ABOUT_FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={faq.q} className="bg-white border border-gray-200">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between px-6 py-4 text-left bg-[#4b5320] text-[#ffcd01]"
                  >
                    <span className="font-oswald text-[22px] font-normal">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 py-4 bg-white">
                      <p className="font-sans text-[17px] text-[#353434] leading-[1.65]">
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

      {/* Section 4: Bottom CTA Section */}
      <section
        className="w-full bg-cover bg-center py-[90px] px-6 text-center"
        style={{
          backgroundImage: `linear-gradient(rgba(12, 11, 11, 0.65), rgba(12, 11, 11, 0.65)), url("https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/imgi_3_img-2-1.jpg.webp")`,
        }}
      >
        <div className="max-w-[900px] mx-auto">
          <h2 className="font-oswald text-[42px] md:text-[58px] font-normal text-white mb-6">
            Ready to Start Your Custom Project?
          </h2>
          <Link to="/contact-frontline-coins-usa/" className="fl-btn-gold w-[240px] h-[52px]">
            CONTACT US
          </Link>
        </div>
      </section>
    </div>
  );
}
