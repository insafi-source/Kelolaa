import { Container } from './Container';
import { Logo } from '@/components/ui/Logo';

export function Footer() {
  return (
    <footer className="border-t border-brand-border bg-white py-12">
      <Container className="grid gap-8 md:grid-cols-4">
        <div><Logo /><p className="mt-3 text-sm text-brand-secondaryText">Aplikasi akuntansi online dan manajemen usaha untuk UMKM Indonesia.</p></div>
        <div><h4 className="font-semibold">Produk</h4><ul className="mt-3 space-y-2 text-sm text-brand-secondaryText"><li>Fitur</li><li>Solusi</li><li>Harga</li><li>Demo</li></ul></div>
        <div><h4 className="font-semibold">Perusahaan</h4><ul className="mt-3 space-y-2 text-sm text-brand-secondaryText"><li>Tentang Kami</li><li>Blog</li><li>Karier</li><li>Kontak</li></ul></div>
        <div><h4 className="font-semibold">Legal</h4><ul className="mt-3 space-y-2 text-sm text-brand-secondaryText"><li>Kebijakan Privasi</li><li>Syarat & Ketentuan</li></ul><p className="mt-4 text-sm">◎ ◉ ◌</p></div>
      </Container>
      <Container className="mt-8 border-t border-brand-border pt-6 text-sm text-brand-secondaryText">© 2025 Kelolaa. All rights reserved.</Container>
    </footer>
  );
}
