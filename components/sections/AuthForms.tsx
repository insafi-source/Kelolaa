import { Container } from '@/components/layout/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';

function Input({ label, type = 'text', required = true }: { label: string; type?: string; required?: boolean }) {
  return <label className="grid gap-1 text-sm font-medium text-brand-navy">{label}<input type={type} required={required} className="h-11 rounded-xl border border-brand-border px-3 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20" /></label>;
}

export function LoginSection() {
  return <section className="py-16"><Container><Card className="mx-auto max-w-md"><SectionHeading title="Masuk ke Kelolaa" description="Kelola bisnis Anda dengan lebih rapi hari ini." /><form className="mt-6 space-y-4"><Input label="Email" type="email" /><Input label="Password" type="password" /><Button className="w-full">Login</Button><a href="#" className="block text-center text-sm text-brand-secondaryText hover:text-brand-navy">Lupa password?</a></form></Card></Container></section>;
}

export function RegisterSection() {
  return <section className="py-16"><Container><Card className="mx-auto max-w-xl"><SectionHeading title="Daftar Coba Gratis" description="Mulai trial 14 hari tanpa kartu kredit." /><form className="mt-6 space-y-4"><div className="grid gap-4 sm:grid-cols-2"><Input label="Nama Lengkap" /><Input label="Nama Bisnis" /></div><Input label="Email" type="email" /><Input label="Nomor WhatsApp" /><Input label="Password" type="password" /><label className="flex items-start gap-2 text-sm text-brand-secondaryText"><input type="checkbox" required className="mt-1" />Saya setuju dengan syarat dan ketentuan Kelolaa.</label><Button className="w-full">Daftar Gratis</Button></form></Card></Container></section>;
}
