import { Hero } from '@/components/sections/Hero';
import { CounterSection } from '@/components/sections/CounterSection';
import { FourPillars } from '@/components/sections/FourPillars';
import { PrincipalMessage } from '@/components/sections/PrincipalMessage';
import { Testimonials } from '@/components/sections/Testimonials';
import { QuickLinks } from '@/components/sections/QuickLinks';

export default function Home() {
  return (
    <>
      <Hero />
      <CounterSection />
      <FourPillars />
      <PrincipalMessage />
      <Testimonials />
      <QuickLinks />
    </>
  );
}
