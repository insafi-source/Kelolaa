import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { LandingSections } from '@/components/sections/LandingSections';

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-brand-soft">
      <Navbar />
      <LandingSections />
      <Footer />
    </main>
  );
}
