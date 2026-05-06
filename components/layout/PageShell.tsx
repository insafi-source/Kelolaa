import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen overflow-x-hidden bg-brand-soft">
      <Navbar />
      {children}
      <Footer />
    </main>
  );
}
