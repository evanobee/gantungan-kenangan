import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import ProductCatalog from '@/components/ProductCatalog';
import CustomPreviewShowcase from '@/components/CustomPreviewShowcase';
import HowToOrder from '@/components/HowToOrder';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <CustomPreviewShowcase />
      <ProductCatalog />
      <About />
      <HowToOrder />
      <Footer />
    </main>
  );
}
