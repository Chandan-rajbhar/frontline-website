import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import PageHero from '../components/PageHero';

const ALL_20_FAQS = [
  {
    q: 'What do I need to start a custom coin or badge?',
    a: 'All you need is an idea, rough sketch, or reference image. Our design team will turn your concept into a professional digital proof.',
  },
  {
    q: 'How do I submit my idea?',
    a: 'You can submit your idea through our Get a Quote form, Contact page, or by emailing info@frontlinecoinsusa.com.',
  },
  {
    q: 'Is the design process really free?',
    a: 'Yes, we provide custom artwork and unlimited design revisions at no cost.',
  },
  {
    q: 'Do you charge mold or setup fees?',
    a: 'No. We do not charge mold fees or setup fees—ever.',
  },
  {
    q: 'Are there any hidden fees or upcharges?',
    a: 'No. Your quote is transparent and straightforward with no hidden fees.',
  },
  {
    q: 'Do you offer bulk pricing?',
    a: 'Yes, we offer competitive bulk pricing depending on quantity, size, and finish options.',
  },
  {
    q: 'Can I make changes after I see the design?',
    a: 'Yes. We offer unlimited free design revisions until you are 100% satisfied.',
  },
  {
    q: 'Can everything be customized?',
    a: 'Yes—shape, size, thickness, plating, edge style, 2D/3D detail, and colors can all be customized.',
  },
  {
    q: 'Will I see a proof before production?',
    a: 'Always. Production only begins after you review and approve your final digital proof.',
  },
  {
    q: 'How long does production take?',
    a: 'Production times vary based on order complexity and quantity, but we are known for fast, reliable turnaround.',
  },
  {
    q: 'Do you offer rush orders?',
    a: 'Yes, let us know your event or deadline when requesting a quote and we will work to meet it.',
  },
  {
    q: 'Where do you ship?',
    a: 'We ship nationwide across the United States and to APO/FPO addresses.',
  },
  {
    q: 'How do you ensure product quality?',
    a: 'Every order undergoes strict quality inspection for plating, enamel fill, weight, and detail before shipping.',
  },
  {
    q: 'What materials do you use?',
    a: 'We use high-grade brass, zinc alloy, iron, and durable enamel finishes tailored to each product.',
  },
  {
    q: 'What makes Frontline Coins USA different?',
    a: 'We are law enforcement owned and operated, charge zero mold fees, provide free unlimited design revisions, and deliver fast, hands-on service.',
  },
  {
    q: 'Will I be updated during the process?',
    a: 'Yes. We keep you informed from initial design proof through production and shipping.',
  },
  {
    q: 'What if I’m not happy with the design?',
    a: 'We will continue revising the artwork at no charge until it matches your vision.',
  },
  {
    q: 'How do I place an order?',
    a: 'Start by requesting a free quote or contacting us. Once your design proof and quote are approved, we begin production.',
  },
  {
    q: 'Are challenge coins good for fundraising?',
    a: 'Yes! Custom challenge coins are one of the highest-return fundraising tools for nonprofits, departments, and community causes.',
  },
  {
    q: 'Who do you typically work with?',
    a: 'We work with law enforcement, fire departments, EMS, military groups, nonprofits, businesses, clubs, and individuals across the U.S.',
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="w-full">
      <PageHero
        h1="FAQ"
        h2="CUSTOM COIN FAQS"
        bgImage="https://www.frontlinecoinsusa.com/wp-content/uploads/2026/06/Untitled-design-5.webp"
      />

      {/* Section 1 */}
      <section className="w-full bg-white px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1250px] mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="font-oswald text-[42px] md:text-[56px] font-normal text-[#4b5320] mb-5">
              Custom Challenge Coin FAQs
            </h2>
            <p className="font-sans text-[17px] text-[#353434] leading-[1.7] mb-8">
              Have questions about designing, ordering, or pricing custom challenge coins, badges,
              and merchandise? Find answers to our most frequently asked questions below.
            </p>
            <Link to="/contact-frontline-coins-usa/" className="fl-btn-gold w-[220px] h-[52px]">
              CONTACT US
            </Link>
          </div>
          <div className="flex-1 flex justify-center">
            <img
              src="https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/Untitled-design-9-1024x768.png.webp"
              alt="Custom Challenge Coin FAQs"
              className="w-full max-w-[540px] h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* Section 2: 20 FAQs */}
      <section className="w-full bg-[#1b252f] px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="font-oswald text-[42px] md:text-[64px] font-normal text-[#ffcd01] mb-8">
            FAQs
          </h2>
          <div className="space-y-3">
            {ALL_20_FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={faq.q} className="bg-white border border-gray-200">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between px-6 py-4 text-left bg-[#253240] text-[#ffcd01]"
                  >
                    <span className="font-oswald text-[21px] md:text-[24px] font-bold pr-4">
                      {faq.q}
                    </span>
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

      {/* Section 3: Still Have Questions? */}
      <section className="w-full bg-[#343916] px-6 py-[71.25px] text-center text-white">
        <div className="max-w-[900px] mx-auto">
          <h2 className="font-oswald text-[40px] md:text-[56px] font-normal text-[#ffcd01] mb-4">
            Still Have Questions? Let’s Talk.
          </h2>
          <p className="font-sans text-[17px] text-[#f0f0f0] leading-[1.7] mb-3">
            Our team is available 24/7 to help answer your questions and guide you through your
            custom order.
          </p>
          <p className="font-sans text-[17px] text-[#f0f0f0] leading-[1.7] mb-8">
            Reach out today for a free design proof and personalized quote.
          </p>
          <Link to="/contact-frontline-coins-usa/" className="fl-btn-gold w-[240px] h-[52px]">
            CONTACT US
          </Link>
        </div>
      </section>
    </div>
  );
}
