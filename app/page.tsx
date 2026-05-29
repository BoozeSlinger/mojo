import Preloader from '@/components/Preloader';
import CustomCursor from '@/components/CustomCursor';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import DualCards from '@/components/DualCards';
import Portfolio from '@/components/Portfolio';
import VinylPlayer from '@/components/VinylPlayer';
import Gigs from '@/components/Gigs';
import About from '@/components/About';
import Booking from '@/components/Booking';
import Footer from '@/components/Footer';

const marquee1Items = [
  'Weddings',
  'Vinyl Nights',
  'Bar Sessions',
  'Portraits',
  'Late Sets',
  'Events',
];

const marquee2Items = [
  'Friday Residency',
  'Saturday Sessions',
  'Sunday Soul',
  'Book the Booth',
];

export default function Home() {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <Nav />
      <main>
        <Hero />
        <Marquee items={marquee1Items} speed={0.6} />
        <DualCards />
        <Portfolio />
        <VinylPlayer />
        <Marquee items={marquee2Items} speed={0.4} outline />
        <Gigs />
        <About />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
