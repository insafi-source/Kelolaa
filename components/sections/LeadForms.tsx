import { Container } from '@/components/layout/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';

function Field({ label, type = 'text' }: { label: string; type?: string }) {
  return <label className="grid gap-1 text-sm font-medium">{label}<input type={type} required className="h-11 rounded-xl border border-brand-border px-3 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20" /></label>;
}

export function ContactSection() {
  return <section className="py-16"><Container><Card className="mx-auto max-w-2xl"><SectionHeading title="Hubungi Tim Kelolaa" description="Kami siap membantu kebutuhan bisnis Anda." /><form className="mt-6 grid gap-4 sm:grid-cols-2"><Field label="Nama" /><Field label="Email" type="email" /><Field label="Nomor Telepon" /><Field label="Nama Bisnis" /><label className="sm:col-span-2 grid gap-1 text-sm font-medium">Pesan<textarea required className="min-h-28 rounded-xl border border-brand-border p-3 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20" /></label><Button className="sm:col-span-2">Kirim Pesan</Button></form></Card></Container></section>;
}

export function DemoSection() {
  return <section className="py-16"><Container><Card className="mx-auto max-w-2xl"><SectionHeading title="Jadwalkan Demo Kelolaa" description="Lihat langsung bagaimana Kelolaa membantu operasional bisnis Anda." /><form className="mt-6 grid gap-4 sm:grid-cols-2"><Field label="Nama" /><Field label="Email" type="email" /><Field label="Bisnis" /><Field label="Jumlah Tim" /><Field label="Waktu Demo" type="datetime-local" /><Button className="sm:col-span-2">Jadwalkan Demo</Button></form></Card></Container></section>;
}
