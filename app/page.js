import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import About from '@/components/About';
import Showcase from '@/components/Showcase';
import ProductScrub from '@/components/ProductScrub';
import Categories from '@/components/Categories';
import Why from '@/components/Why';
import Visit from '@/components/Visit';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Showcase />
      <ProductScrub />
      <Categories />
      <Why />
      <Visit />
      <Footer />
    </>
  );
}
