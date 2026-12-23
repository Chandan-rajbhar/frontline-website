import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import PageHero from '../components/PageHero';

const REVIEWS = [
  {
    name: 'Paul M.',
    rating: 5,
    quote:
      'Excellent experience…! Very good people to work with. The coins we ordered are extremely nice and are exactly what we wanted.',
  },
  {
    name: 'Mr. Tom',
    rating: 5,
    quote:
      'The experience from the first contact to final order I was kept up to date on every aspect. Very excited to get the badge.',
  },
];

const WHY_CUSTOMERS_CHOOSE = [
  {
    title: 'Consistent Quality Craftsmanship',
    desc: 'Every coin, badge, and custom item is produced with sharp detail, durable materials, and clean finishes.',
  },
  {
    title: 'Personalized Service',
    desc: 'We guide you from initial idea through final delivery with responsive, hands-on support.',
  },
  {
    title: 'Reliable & Transparent Process',
    desc: 'You stay informed at every step—from digital proof approval to production and shipping.',
  },
  {
    title: 'Fast Production',
    desc: 'We deliver on time for your ceremonies, fundraisers, and events without compromising quality.',
  },
  {
    title: 'No Mold Fees & Free Design Changes',
    desc: 'Unlimited design revisions and zero mold fees give you total confidence before production begins.',
  },
];

export default function Testimonials() {
  return (
    <div className="w-full">
      <PageHero
        h1="TESTIMONIALS"
        h2="FRONTLINE COINS USA REVIEWS"
        bgImage="https://www.frontlinecoinsusa.com/wp-content/uploads/2026/06/Untitled-design-5.webp"
      />

      {/* Section 1 */}
      <section className="w-full bg-white px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1250px] mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="font-oswald text-[42px] md:text-[56px] font-normal text-[#4b5320] mb-6">
              Customer Testimonials &amp; Reviews
            </h2>
            <div className="space-y-4 font-sans text-[17px] text-[#353434] leading-[1.7] mb-8">
              <p>
                At Frontline Coins USA, our reputation is built on quality craftsmanship, reliable
                service, and lasting relationships with the organizations we serve.
              </p>
              <p>
                From law enforcement agencies and first responders to nonprofits and businesses, our
                clients trust us to deliver custom products that represent their mission with pride.
              </p>
              <p>
                Read what our customers have to say about working with our team from initial
                concept to final delivery.
              </p>
            </div>
            <Link to="/contact-frontline-coins-usa/" className="fl-btn-gold w-[220px] h-[52px]">
              CONTACT US
            </Link>
          </div>
          <div className="flex-1 flex justify-center">
            <img
              src="https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/Untitled-design-8-1024x430.png.webp"
              alt="Customer Testimonials"
              className="w-full max-w-[580px] h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="w-full bg-[#343916] text-white px-6 md:px-[71.25px] py-[71.25px] text-center">
        <div className="max-w-[1000px] mx-auto">
          <h2 className="font-oswald text-[40px] md:text-[56px] font-normal text-[#ffcd01] mb-5">
            Trusted by Organizations Nationwide
          </h2>
          <p className="font-sans text-[17px] text-[#f0f0f0] leading-[1.7] mb-4">
            We are proud to partner with police departments, fire stations, EMS teams, military
            units, nonprofits, and community organizations across the United States.
          </p>
          <p className="font-sans text-[17px] text-[#f0f0f0] leading-[1.7]">
            Our commitment to communication, precision, and zero hidden fees keeps clients coming
            back for every new project.
          </p>
        </div>
      </section>

      {/* Section 3: What Our Clients Are Saying */}
      <section className="w-full bg-[#f0f0f0] px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1150px] mx-auto">
          <h2 className="font-oswald text-[40px] md:text-[56px] font-normal text-[#4b5320] text-center mb-10">
            What Our Clients Are Saying
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {REVIEWS.map((rev) => (
              <div key={rev.name} className="bg-white p-8 shadow-sm border border-gray-200">
                <div className="flex items-center gap-1 text-[#ffcd01] mb-4">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="font-sans text-[17px] text-[#353434] italic leading-[1.7] mb-5">
                  “{rev.quote}”
                </p>
                <p className="font-oswald text-[22px] text-[#4b5320]">{rev.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Real Results */}
      <section className="w-full bg-white px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="font-oswald text-[40px] md:text-[54px] font-normal text-[#4b5320] mb-5">
            Real Results That Build Trust
          </h2>
          <p className="font-sans text-[17px] text-[#353434] mb-4">
            Whether you are:
          </p>
          <ul className="list-disc pl-6 space-y-2 font-sans text-[17px] text-[#353434]">
            <li>A fundraiser that needs a unique product</li>
            <li>A department recognizing service and achievement</li>
            <li>A business creating branded merchandise</li>
          </ul>
        </div>
      </section>

      {/* Section 5: Why Customers Choose Frontline Coins USA */}
      <section className="w-full bg-[#4b5320] px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1250px] mx-auto">
          <h2 className="font-oswald text-[40px] md:text-[56px] font-normal text-white text-center mb-10">
            Why Customers Choose Frontline Coins USA
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {WHY_CUSTOMERS_CHOOSE.map((item) => (
              <div key={item.title} className="bg-[#f0f0f0] p-5">
                <h3 className="font-oswald text-[22px] text-[#4b5320] mb-3">{item.title}</h3>
                <p className="font-sans text-[16px] text-[#404040] leading-[1.6]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Bottom CTA */}
      <section className="w-full bg-[#343916] px-6 py-[71.25px] text-center text-white">
        <div className="max-w-[900px] mx-auto">
          <h2 className="font-oswald text-[40px] md:text-[56px] font-normal text-[#ffcd01] mb-4">
            Want to Be Our Next Success Story?
          </h2>
          <p className="font-sans text-[17px] text-[#f0f0f0] leading-[1.7] mb-3">
            Let’s create custom challenge coins, badges, or merchandise that your team or
            community will be proud to carry.
          </p>
          <p className="font-sans text-[17px] text-[#f0f0f0] leading-[1.7] mb-8">
            Reach out today for your free design proof and quote—with no mold fees and fast
            production.
          </p>
          <Link to="/contact-frontline-coins-usa/" className="fl-btn-gold w-[240px] h-[52px]">
            CONTACT US
          </Link>
        </div>
      </section>
    </div>
  );
}
