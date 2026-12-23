import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Clock, Mail, Phone, Menu, X } from 'lucide-react';
import { ASSETS, NAV_ITEMS } from '../data/siteData';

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

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobilePortfolioOpen, setMobilePortfolioOpen] = useState(false);
  const [desktopPortfolioOpen, setDesktopPortfolioOpen] = useState(false);
  const location = useLocation();

  const isPortfolioChildActive = NAV_ITEMS.find((n) => n.label === 'PORTFOLIO')?.children?.some(
    (c) => location.pathname === c.to
  );

  return (
    <header className="relative z-40 w-full">
      {/* Row 1: Top Announcement Bar (60px, hidden on tablet/mobile) */}
      <div className="hidden lg:flex items-center justify-center h-[60px] bg-[#343916] px-6 overflow-hidden">
        <div className="flex items-center justify-center gap-x-8 text-[#ffffff] font-sans text-[14px] whitespace-nowrap">
          {[0, 1, 2].map((idx) => (
            <span key={idx} className="inline-flex items-center gap-2 shrink-0">
              <span className="text-[#ffcd01] text-[13px]" aria-hidden="true">★</span>
              <span>A Verified and Approved Vendor for the U.S. Federal Government</span>
            </span>
          ))}
        </div>
      </div>

      {/* Row 2: Utility / Contact Bar (60px, hidden on tablet/mobile) */}
      <div className="hidden lg:flex items-center justify-between h-[60px] bg-[#4b5320] px-[77px]">
        {/* Left: Social icons in #ffcd01 rounded squares */}
        <div className="flex items-center gap-2.5">
          <a
            href="https://www.facebook.com/people/Frontline-Coins-USA/100076226072437/"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="w-8 h-8 rounded-[5px] bg-[#ffcd01] text-[#343916] flex items-center justify-center hover:opacity-90 transition-opacity"
          >
            <FacebookIcon />
          </a>
          <a
            href="https://www.instagram.com/frontlinecoinsusa"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="w-8 h-8 rounded-[5px] bg-[#ffcd01] text-[#343916] flex items-center justify-center hover:opacity-90 transition-opacity"
          >
            <InstagramIcon />
          </a>
          <a
            href="https://www.tiktok.com/@frontlineswag.com"
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok"
            className="w-8 h-8 rounded-[5px] bg-[#ffcd01] text-[#343916] flex items-center justify-center hover:opacity-90 transition-opacity"
          >
            <TikTokIcon />
          </a>
        </div>

        {/* Right: 24/7, Email, Phone */}
        <div className="flex items-center gap-8 text-[#ffffff] font-sans text-[14px]">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#ffcd01]" />
            <span>24/7</span>
          </div>
          <a
            href="mailto:info@frontlinecoinsusa.com"
            className="flex items-center gap-2 text-[#ffffff] hover:text-[#ffcd01] transition-colors"
          >
            <Mail className="w-4 h-4 text-[#ffcd01]" />
            <span>info@frontlinecoinsusa.com</span>
          </a>
          <a
            href="tel:(443)%20324-3900"
            className="flex items-center gap-2 text-[#ffffff] hover:text-[#ffcd01] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#ffcd01]" />
            <span>(443) 324-3900</span>
          </a>
        </div>
      </div>

      {/* Row 3: Main Navigation Bar (231.64px desktop, dark camo background + #ffcd01 bottom accent) */}
      <div
        className="relative w-full bg-cover bg-center border-b-[4px] border-[#ffcd01]"
        style={{
          backgroundImage: `linear-gradient(rgba(12, 11, 11, 0.52), rgba(12, 11, 11, 0.52)), url("${ASSETS.headerCamoBg}")`,
        }}
      >
        <div className="max-w-[1600px] mx-auto px-4 lg:px-10 py-3 lg:py-0 lg:h-[227px] flex items-center justify-between gap-4">
          {/* Left: Logo + Tagline */}
          <Link
            to="/"
            className="flex flex-col items-center shrink-0 no-underline"
            onClick={() => setMobileOpen(false)}
          >
            <img
              src={ASSETS.headerLogo}
              alt="Frontline Coins USA"
              className="w-[120px] h-auto lg:w-[153.72px] lg:h-[104.25px] object-contain"
            />
            <span className="mt-1.5 text-center text-[#ffffff] font-sans text-[12px] lg:text-[13px] leading-[1.35] max-w-[187px]">
              Law Enforcement Owned and Operated Company.
            </span>
          </Link>

          {/* Center: Desktop Navigation (Single horizontal row) */}
          <nav className="hidden lg:flex flex-1 flex-nowrap items-center justify-center gap-x-3.5 xl:gap-x-5">
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children);
              if (hasChildren) {
                return (
                  <div
                    key={item.label}
                    className="relative group"
                    onMouseEnter={() => setDesktopPortfolioOpen(true)}
                    onMouseLeave={() => setDesktopPortfolioOpen(false)}
                  >
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `inline-flex items-center gap-1 whitespace-nowrap font-oswald text-[15px] xl:text-[17px] font-normal uppercase tracking-normal pb-1 transition-colors ${
                          isActive || isPortfolioChildActive
                            ? 'text-[#ffcd01] border-b-2 border-[#ffcd01]'
                            : 'text-[#f0f0f0] hover:text-[#ffcd01]'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="w-4 h-4" />
                    </NavLink>

                    {/* Dropdown menu */}
                    <div
                      className={`absolute left-0 top-full pt-1 z-50 min-w-[260px] transition-all duration-150 ${
                        desktopPortfolioOpen
                          ? 'opacity-100 visible translate-y-0'
                          : 'opacity-0 invisible -translate-y-1'
                      }`}
                    >
                      <div className="bg-white shadow-lg border border-gray-200 py-1">
                        {item.children.map((sub) => (
                          <NavLink
                            key={sub.to}
                            to={sub.to}
                            onClick={() => setDesktopPortfolioOpen(false)}
                            className={({ isActive }) =>
                              `block px-4 py-2.5 font-sans text-[13px] font-normal transition-colors ${
                                isActive
                                  ? 'bg-[#3f444b] text-[#ffffff]'
                                  : 'text-[#33373d] hover:bg-[#3f444b] hover:text-[#ffffff]'
                              }`
                            }
                          >
                            {sub.label}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `whitespace-nowrap font-oswald text-[15px] xl:text-[17px] font-normal uppercase tracking-normal pb-1 transition-colors ${
                      isActive
                        ? 'text-[#ffcd01] border-b-2 border-[#ffcd01]'
                        : 'text-[#f0f0f0] hover:text-[#ffcd01]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Right: Desktop CTA Button */}
          <div className="hidden lg:block shrink-0">
            <Link to="/get-a-quote" className="fl-btn-header-cta">
              GET A QUOTE
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            aria-label="Menu Toggle"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden text-white p-2 focus:outline-none"
          >
            {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden w-full bg-white border-t border-gray-200 shadow-xl">
            <nav className="flex flex-col">
              {NAV_ITEMS.map((item) => {
                if (item.children) {
                  return (
                    <div key={item.label} className="border-b border-gray-100">
                      <div className="flex items-center justify-between bg-white">
                        <NavLink
                          to={item.to}
                          onClick={() => setMobileOpen(false)}
                          className={({ isActive }) =>
                            `flex-1 px-5 py-3.5 font-oswald text-[16px] uppercase ${
                              isActive || isPortfolioChildActive
                                ? 'bg-[#3f444b] text-white'
                                : 'bg-white text-[#33373d]'
                            }`
                          }
                        >
                          {item.label}
                        </NavLink>
                        <button
                          type="button"
                          aria-label="Toggle Portfolio Submenu"
                          onClick={() => setMobilePortfolioOpen((p) => !p)}
                          className="px-4 py-3.5 text-[#33373d] bg-white"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              mobilePortfolioOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>
                      {mobilePortfolioOpen && (
                        <div className="bg-[#f7f7f7] flex flex-col">
                          {item.children.map((sub) => (
                            <NavLink
                              key={sub.to}
                              to={sub.to}
                              onClick={() => setMobileOpen(false)}
                              className={({ isActive }) =>
                                `pl-8 pr-5 py-2.5 font-sans text-[13px] border-t border-gray-100 ${
                                  isActive
                                    ? 'bg-[#3f444b] text-white'
                                    : 'text-[#33373d] hover:bg-[#3f444b] hover:text-white'
                                }`
                              }
                            >
                              {sub.label}
                            </NavLink>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `px-5 py-3.5 font-oswald text-[16px] uppercase border-b border-gray-100 ${
                        isActive
                          ? 'bg-[#3f444b] text-white'
                          : 'bg-white text-[#33373d] hover:bg-[#3f444b] hover:text-white'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
