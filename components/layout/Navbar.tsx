'use client';

import { useState } from 'react';
import { navLinks } from '@/data/landing';
import { Container } from './Container';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-brand-border bg-white/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => <a key={item} href="#" className="text-sm text-brand-secondaryText hover:text-brand-navy">{item}</a>)}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Button variant="outline">Login</Button>
          <Button>Coba Gratis</Button>
        </div>
        <button onClick={() => setOpen(!open)} className="rounded-lg border border-brand-border p-2 md:hidden" aria-label="Toggle menu" aria-expanded={open}>
          {open ? "✕" : "☰"}
        </button>
      </Container>
      <div className={open ? 'border-t border-brand-border bg-white md:hidden' : 'hidden'}>
        <Container className="space-y-4 py-4">
          {navLinks.map((item) => <a key={item} href="#" className="block text-sm text-brand-secondaryText">{item}</a>)}
          <div className="grid grid-cols-2 gap-3"><Button variant="outline">Login</Button><Button>Coba Gratis</Button></div>
        </Container>
      </div>
    </header>
  );
}
