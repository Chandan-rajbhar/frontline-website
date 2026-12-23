import { useState } from 'react';
import PageHero from '../components/PageHero';

const WHY_CONTACT = [
  'Free Design Changes',
  'No Mold Fees',
  'Fast Production',
  'Law Enforcement Owned & Operated',
  'Personalized Service',
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    message: '',
    smsMarketing: false,
    smsNonMarketing: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="w-full">
      <PageHero
        h1="CONTACT"
        h2="CONTACT CUSTOM COIN COMPANY"
        bgImage="https://www.frontlinecoinsusa.com/wp-content/uploads/2026/05/Gemini_Generated_Image_6d3r26d3r26d3r26-scaled.png"
      />

      {/* Section 1: Intro */}
      <section className="w-full bg-white px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="font-oswald text-[42px] md:text-[56px] font-normal text-[#4b5320] mb-5">
              Contact Frontline Coins USA
            </h2>
            <p className="font-sans text-[17px] text-[#353434] leading-[1.7] mb-4">
              Have a question about custom challenge coins, badges, patches, or branded swag? We’re
              here to make the process simple from your first message to final delivery.
            </p>
            <p className="font-sans text-[17px] text-[#353434] leading-[1.7]">
              Our team is available 24/7 to help guide you through the process.
            </p>
          </div>
          <div className="flex-1 flex justify-center">
            <img
              src="https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/654474277_18089233865273508_6008809070169302508_n-1-1024x1024.webp"
              alt="Frontline Coins USA Contact"
              className="w-full max-w-[440px] h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Get in Touch + Form */}
      <section className="w-full bg-[#f0f0f0] px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Direct Contact Info */}
          <div className="lg:col-span-5 bg-[#343916] text-white p-8">
            <h2 className="font-oswald text-[36px] text-[#ffcd01] mb-3">Get in Touch</h2>
            <p className="font-sans text-[16px] text-[#f0f0f0] mb-8">
              Reach out to us directly using any of the methods below:
            </p>
            <div className="space-y-6">
              <div>
                <h3 className="font-oswald text-[20px] text-[#ffcd01]">Availability</h3>
                <p className="font-sans text-[16px] text-white">24/7</p>
              </div>
              <div>
                <h3 className="font-oswald text-[20px] text-[#ffcd01]">Phone</h3>
                <a href="tel:+14432322646" className="font-sans text-[16px] text-white hover:text-[#ffcd01]">
                  443-232-COIN (2646)
                </a>
              </div>
              <div>
                <h3 className="font-oswald text-[20px] text-[#ffcd01]">Email</h3>
                <a
                  href="mailto:info@frontlinecoinsusa.com"
                  className="font-sans text-[16px] text-white hover:text-[#ffcd01]"
                >
                  info@frontlinecoinsusa.com
                </a>
              </div>
              <div>
                <h3 className="font-oswald text-[20px] text-[#ffcd01] mb-2">Follow Us</h3>
                <div className="flex gap-4 font-sans text-[15px]">
                  <a
                    href="https://www.facebook.com/people/Frontline-Coins-USA/100076226072437/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#ffcd01]"
                  >
                    Facebook
                  </a>
                  <a
                    href="https://www.instagram.com/frontlinecoinsusa"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#ffcd01]"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://www.tiktok.com/@frontlineswag.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#ffcd01]"
                  >
                    TikTok
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Us Form */}
          <div className="lg:col-span-7 bg-white p-8 shadow-sm border border-gray-200">
            <h3 className="font-oswald text-[32px] text-[#4b5320] mb-6">Contact Us</h3>
            {sent ? (
              <div className="bg-[#343916] text-white p-6">
                <p className="font-oswald text-[24px] text-[#ffcd01] mb-2">Message Sent!</p>
                <p className="font-sans text-[16px]">
                  Thank you for contacting Frontline Coins USA. Our team will reply shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    id="contact-first-name"
                    name="firstName"
                    type="text"
                    aria-label="First Name"
                    placeholder="First Name"
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-[4px]"
                  />
                  <input
                    id="contact-last-name"
                    name="lastName"
                    type="text"
                    aria-label="Last Name"
                    placeholder="Last Name"
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-[4px]"
                  />
                </div>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  required
                  aria-label="Phone Number"
                  placeholder="Phone Number *"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-[4px]"
                />
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  aria-label="Email"
                  placeholder="Email *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-[4px]"
                />
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  aria-label="Message"
                  placeholder="Message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-[4px]"
                />
                <div className="space-y-2 font-sans text-[13px] text-[#404040]">
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.smsMarketing}
                      onChange={(e) => setForm({ ...form, smsMarketing: e.target.checked })}
                      className="mt-1"
                    />
                    <span>I agree to receive marketing text messages from Frontline Coins USA.</span>
                  </label>
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.smsNonMarketing}
                      onChange={(e) => setForm({ ...form, smsNonMarketing: e.target.checked })}
                      className="mt-1"
                    />
                    <span>
                      I agree to receive non-marketing text messages regarding my inquiry or order.
                    </span>
                  </label>
                </div>
                <button type="submit" className="fl-btn-gold w-[180px] h-[48px]">
                  Send
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Section 3: Why Contact */}
      <section className="w-full bg-[#4b5320] px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1250px] mx-auto">
          <h2 className="font-oswald text-[40px] md:text-[54px] font-normal text-white text-center mb-10">
            Why Contact Frontline Coins USA
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {WHY_CONTACT.map((title) => (
              <div key={title} className="bg-[#f0f0f0] p-6 flex items-center justify-center text-center">
                <h3 className="font-oswald text-[22px] text-[#4b5320]">{title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
