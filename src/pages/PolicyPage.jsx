import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';

export default function PolicyPage({ type }) {
  const isPrivacy = type === 'privacy';
  return (
    <div className="w-full">
      <PageHero
        h1={isPrivacy ? 'PRIVACY POLICY' : 'TERMS & CONDITIONS'}
        h2="FRONTLINE COINS USA"
        bgImage="https://www.frontlinecoinsusa.com/wp-content/uploads/2026/06/Untitled-design-5.webp"
      />
      <section className="w-full bg-white px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[950px] mx-auto space-y-5 font-sans text-[17px] text-[#353434] leading-[1.75]">
          <h2 className="font-oswald text-[36px] text-[#4b5320]">
            {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
          </h2>
          {isPrivacy ? (
            <>
              <p>
                Frontline Coins USA respects your privacy and is committed to protecting the
                personal information you share with us when requesting quotes, placing orders, or
                contacting our team.
              </p>
              <p>
                Information collected through our forms (such as your name, email address, phone
                number, and project specifications) is used solely to prepare custom design proofs,
                provide quotes, fulfill orders, and communicate with you regarding your project.
              </p>
              <p>
                We do not sell or rent your personal information to third parties. For questions
                regarding your data, contact us at{' '}
                <a href="mailto:info@frontlinecoinsusa.com" className="text-[#4b5320] underline">
                  info@frontlinecoinsusa.com
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                By accessing and placing orders with Frontline Coins USA, you agree to the terms
                outlined below. All custom artwork proofs are provided free of charge with
                unlimited revisions prior to final production approval.
              </p>
              <p>
                Production begins only after written or digital proof approval. Due to the custom
                nature of personalized challenge coins, badges, and merchandise, approved custom
                orders cannot be canceled once production has started.
              </p>
              <p>
                For any questions about an order or quote, please call{' '}
                <a href="tel:(443)%20324-3900" className="text-[#4b5320] underline">
                  (443) 324-3900
                </a>{' '}
                or email{' '}
                <a href="mailto:info@frontlinecoinsusa.com" className="text-[#4b5320] underline">
                  info@frontlinecoinsusa.com
                </a>
                .
              </p>
            </>
          )}
          <div className="pt-4">
            <Link to="/contact-frontline-coins-usa/" className="fl-btn-gold w-[220px] h-[52px]">
              CONTACT US
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
