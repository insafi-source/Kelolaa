import { siteConfig } from '@/data/site';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Hero() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading title="Kelola Keuangan Bisnis Tanpa Ribet" description={siteConfig.tagline} />
        <Card className="mt-10 mx-auto max-w-4xl text-center">
          <p className="text-brand-secondaryText">
            Placeholder hero: nantinya area ini akan berisi ilustrasi produk, CTA utama, dan highlight fitur inti.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button>Coba Demo</Button>
            <Button variant="outline">Lihat Fitur</Button>
          </div>
        </Card>
      </Container>
    </section>
  );
}
