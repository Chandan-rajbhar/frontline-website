import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Services from './pages/Services';
import Shop from './pages/Shop';
import Swag from './pages/Swag';
import Testimonials from './pages/Testimonials';
import FAQ from './pages/FAQ';
import Portfolio from './pages/Portfolio';
import Blog from './pages/Blog';
import GetAQuote from './pages/GetAQuote';
import Contact from './pages/Contact';
import PolicyPage from './pages/PolicyPage';
import PortfolioCategory from './pages/PortfolioCategory';
import FrontlineChatbot from './components/FrontlineChatbot';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us-custom-coin-experts/" element={<AboutUs />} />
          <Route path="/about-us/" element={<AboutUs />} />
          <Route path="/custom-challenge-coins-services/" element={<Services />} />
          <Route path="/shop-challenge-coins/" element={<Shop />} />
          <Route path="/custom-swag-merchandise/" element={<Swag />} />
          <Route path="/frontline-coins-usa-reviews/" element={<Testimonials />} />
          <Route path="/custom-coin-faqs/" element={<FAQ />} />
          <Route path="/custom-coin-portfolio/" element={<Portfolio />} />
          <Route
            path="/custom-challenge-coins/"
            element={<PortfolioCategory categoryKey="custom-challenge-coins" />}
          />
          <Route
            path="/custom-trail-badges/"
            element={<PortfolioCategory categoryKey="custom-trail-badges" />}
          />
          <Route
            path="/custom-police-fire-ems-badges/"
            element={<PortfolioCategory categoryKey="custom-police-fire-ems-badges" />}
          />
          <Route
            path="/custom-bottle-openers/"
            element={<PortfolioCategory categoryKey="custom-bottle-openers" />}
          />
          <Route
            path="/custom-keychains/"
            element={<PortfolioCategory categoryKey="custom-keychains" />}
          />
          <Route
            path="/custom-poker-chips/"
            element={<PortfolioCategory categoryKey="custom-poker-chips" />}
          />
          <Route
            path="/custom-lapel-pins/"
            element={<PortfolioCategory categoryKey="custom-lapel-pins" />}
          />
          <Route
            path="/custom-medals/"
            element={<PortfolioCategory categoryKey="custom-medals" />}
          />
          <Route path="/blog/" element={<Blog />} />
          <Route path="/get-a-quote" element={<GetAQuote />} />
          <Route path="/get-a-quote/" element={<GetAQuote />} />
          <Route path="/custom-coin-quote-request/" element={<GetAQuote />} />
          <Route path="/contact-frontline-coins-usa/" element={<Contact />} />
          <Route path="/privacy-policy/" element={<PolicyPage type="privacy" />} />
          <Route path="/terms-conditions/" element={<PolicyPage type="terms" />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <FrontlineChatbot />
    </div>
  );
}
