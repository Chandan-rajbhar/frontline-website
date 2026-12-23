import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../data/siteData';

function FacebookIcon() {
  return (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 320 512" aria-hidden="true">
      <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 448 512" aria-hidden="true">
      <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 448 512" aria-hidden="true">
      <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z" />
    </svg>
  );
}

const QUICKLINKS = [
  { label: 'About Us', to: '/about-us-custom-coin-experts/' },
  { label: 'Swag', to: '/custom-swag-merchandise/' },
  { label: 'Services', to: '/custom-challenge-coins-services/' },
  { label: 'Testimonials', to: '/frontline-coins-usa-reviews/' },
  { label: 'FAQ', to: '/custom-coin-faqs/' },
  { label: 'Portfolio', to: '/custom-coin-portfolio/' },
  { label: 'Blog', to: '/blog/' },
  { label: 'Get a Quote', to: '/get-a-quote' },
  { label: 'Contact', to: '/contact-frontline-coins-usa/' },
];

const FOOTER_PRODUCTS = [
  'Challenge Coins',
  'Lapel Pins',
  'Patches',
  'Police Badges',
  'Key Chains',
  'Medals',
  'Bottle Openers',
  'Badges/Labels/Sticker',
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="w-full">
      {/* Main Footer (#343916, padding 55px) */}
      <div className="bg-[#343916] text-white px-6 md:px-[55px] py-[55px]">
        <div className="max-w-[1330px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand & Contact */}
          <div className="flex flex-col items-start">
            <Link to="/" className="inline-block mb-3">
              <img
                src={ASSETS.footerLogo}
                alt="Frontline Coins USA"
                className="w-[160px] h-[108px] object-contain"
              />
            </Link>
            <p className="font-sans text-[14px] text-[#f0f0f0] mb-4">
              Law Enforcement Owned and Operated Company.
            </p>
            <div className="space-y-1.5 font-sans text-[14px] text-[#f0f0f0]">
              <p>
                <span className="font-semibold text-white">Phone: </span>
                <a href="tel:(443)%20324-3900" className="hover:text-[#ffcd01]">
                  (443) 324-3900
                </a>
              </p>
              <p>
                <span className="font-semibold text-white">Email: </span>
                <a href="mailto:info@frontlinecoinsusa.com" className="hover:text-[#ffcd01]">
                  info@frontlinecoinsusa.com
                </a>
              </p>
              <p>
                <span className="font-semibold text-white">Availability: </span>24/7
              </p>
            </div>

            <div className="flex items-center gap-2.5 mt-5">
              <a
                href="https://www.facebook.com/people/Frontline-Coins-USA/100076226072437/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-[5px] bg-[#ffcd01] text-[#343916] flex items-center justify-center hover:opacity-90"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://www.instagram.com/frontlinecoinsusa"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-[5px] bg-[#ffcd01] text-[#343916] flex items-center justify-center hover:opacity-90"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.tiktok.com/@frontlineswag.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="w-8 h-8 rounded-[5px] bg-[#ffcd01] text-[#343916] flex items-center justify-center hover:opacity-90"
              >
                <TikTokIcon />
              </a>
            </div>

            <div className="flex flex-col gap-1.5 mt-5 font-sans text-[13px] text-[#f0f0f0]">
              <Link to="/privacy-policy/" className="hover:text-[#ffcd01]">
                Privacy Policy
              </Link>
              <Link to="/terms-conditions/" className="hover:text-[#ffcd01]">
                Terms and Conditions
              </Link>
            </div>
          </div>

          {/* Col 2: Quicklinks */}
          <div>
            <h3 className="font-oswald text-[22px] font-normal text-[#ffcd01] mb-4 uppercase">
              Quicklinks
            </h3>
            <ul className="space-y-2 font-sans text-[15px]">
              {QUICKLINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#f0f0f0] hover:text-[#ffcd01] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Our Products */}
          <div>
            <h3 className="font-oswald text-[22px] font-normal text-[#ffcd01] mb-4 uppercase">
              Our Products
            </h3>
            <ul className="space-y-2 font-sans text-[15px] text-[#f0f0f0]">
              {FOOTER_PRODUCTS.map((prod) => (
                <li key={prod}>{prod}</li>
              ))}
            </ul>
          </div>

          {/* Col 4: Stay in the Know ! */}
          <div>
            <h3 className="font-oswald text-[22px] font-normal text-[#ffcd01] mb-4 uppercase">
              Stay in the Know !
            </h3>
            <p className="font-sans text-[14px] text-[#f0f0f0] mb-4 leading-relaxed">
              Be the first to know about new arrivals, look, sales &amp; promos!
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <input
                id="footer-newsletter-email"
                name="email"
                type="email"
                required
                aria-label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-3.5 py-2.5 bg-white text-[#353434] font-sans text-[14px] rounded-[4px] border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ffcd01]"
              />
              <button
                type="submit"
                className="w-[122px] h-[40px] bg-[#4b5320] hover:bg-[#ffcd01] hover:text-[#343916] text-white font-oswald text-[13px] font-semibold uppercase tracking-wider rounded-[4px] border border-[#ffcd01] transition-colors"
              >
                SUBSCRIBE
              </button>
              {subscribed && (
                <p className="font-sans text-[13px] text-[#ffcd01]">
                  Thank you for subscribing!
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Copyright Bar (#111111, padding 13px 0) */}
      <div className="bg-[#111111] py-[13px] px-4">
        <div className="max-w-[1200px] mx-auto text-center font-sans text-[13px] text-[#f0f0f0]">
          © 2026 Frontline Coins USA. All Rights Reserved. | Powered by{' '}
          <a
            href="https://consumrbuzz.com/"
            target="_blank"
            rel="noreferrer"
            className="text-[#ffcd01] hover:underline"
          >
            Consumr Buzz
          </a>
        </div>
      </div>
    </footer>
  );
}
