import { Container } from '@/components/layout/Container';
import { Card } from '@/components/ui/Card';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function InfoPageSection({ title, description, points }: { title: string; description: string; points: string[] }) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading title={title} description={description} />
        <Card className="mx-auto mt-8 max-w-3xl">
          <ul className="space-y-3 text-brand-secondaryText">
            {points.map((point) => (
              <li key={point}>• {point}</li>
            ))}
          </ul>
        </Card>
      </Container>
    </section>
  );
}
