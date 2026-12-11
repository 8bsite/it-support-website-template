import A from '@/components/sections/A';
import Nav from '@/components/sections/Nav';
import Inventory from '@/components/sections/Inventory';
import Line from '@/components/sections/Line';
import Offices from '@/components/sections/Offices';
import Security from '@/components/sections/Security';
import Plans from '@/components/sections/Plans';
import Cases from '@/components/sections/Cases';
import Team from '@/components/sections/Team';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Nav />
      <main id="main">
        <Inventory />
        <Line />
        <Offices />
        <Security />
        <Plans />
        <Cases />
        <Team />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
