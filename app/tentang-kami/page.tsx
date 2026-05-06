import { PageShell } from '@/components/layout/PageShell';
import { InfoPageSection } from '@/components/sections/InfoPageSection';
import { pages } from '@/data/pages';
export default function Page(){const p=pages['tentang-kami']; return <PageShell><InfoPageSection title={p.title} description={p.description} points={p.points} /></PageShell>;}
