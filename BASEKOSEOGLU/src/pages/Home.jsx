import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import StatsSection from '../components/StatsSection';
import AboutPreview from '../components/AboutPreview';
import ProductsPreview from '../components/ProductsPreview';
import PriceBoard from '../components/PriceBoard';
import OrchardSection from '../components/OrchardSection';
import TimelineSection from '../components/TimelineSection';

export default function Home() {
  return (
    <div className="font-body">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <AboutPreview />
      <ProductsPreview />
      <PriceBoard />
      <OrchardSection />
      <TimelineSection />
      <Footer />
    </div>
  );
}