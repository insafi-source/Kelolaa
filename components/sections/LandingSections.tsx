'use client';

import { useState } from 'react';
import { blogs, businessSolutions, faqs, features, painPoints, pricingFeatures, showcase, solutions, trustCategories, valueProps } from '@/data/landing';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function LandingSections() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  return (
    <>
      <section className="py-16"><Container className="grid gap-10 lg:grid-cols-2 lg:items-center"><div><span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">Software Akuntansi Online untuk UMKM</span><h1 className="mt-4 text-4xl font-extrabold text-brand-navy md:text-5xl">Software Akuntansi Online untuk Bisnis yang Lebih Rapi.</h1><p className="mt-4 text-brand-secondaryText">Buat invoice, catat transaksi, kelola stok, pantau kas, dan lihat laporan keuangan dalam satu aplikasi yang mudah digunakan.</p><div className="mt-6 flex flex-wrap gap-3"><Button>Coba Gratis</Button><Button variant="outline">Lihat Demo</Button></div><div className="mt-6 grid gap-2 text-sm text-brand-secondaryText"><p>✓ Mudah digunakan</p><p>✓ Data aman & terlindungi</p><p>✓ Support lokal Indonesia</p></div></div><Card className="overflow-hidden"><div className="grid grid-cols-[170px_1fr] gap-4"><aside className="rounded-xl bg-slate-100 p-3 text-xs">{['Dashboard','Penjualan','Pembelian','Stok','Kas & Bank','Laporan','Kontak','Pengaturan'].map(i=><p key={i} className='mb-2'>{i}</p>)}</aside><div className="space-y-3"><div className="grid grid-cols-2 gap-2 text-xs">{['Penjualan Bulan Ini','Laba Bersih','Invoice Belum Dibayar','Stok Menipis'].map(i=><div key={i} className='rounded-lg border border-brand-border p-2'>{i}</div>)}</div><div className="h-24 rounded-lg bg-gradient-to-r from-green-100 to-green-50 p-2 text-xs">Grafik Penjualan</div><div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded-lg border p-2">Ringkasan Kas</div><div className="rounded-lg border p-2">Aktivitas Terbaru</div></div></div></div></Card></Container></section>

      <section className="py-12"><Container><SectionHeading title="Dipercaya untuk bantu berbagai jenis usaha" /><div className="mt-8 flex flex-wrap justify-center gap-3">{trustCategories.map(c=><span key={c} className='rounded-full border border-brand-border bg-white px-4 py-2 text-sm'>{c}</span>)}</div></Container></section>

      <section className="py-12"><Container className="grid gap-6 md:grid-cols-2"><Card><h3 className="mb-3 text-xl font-bold">Masih catat bisnis secara manual?</h3><ul className="space-y-2 text-brand-secondaryText">{painPoints.map(p=><li key={p}>• {p}</li>)}</ul></Card><Card className="border-green-200 bg-green-50"><h3 className="mb-3 text-xl font-bold">Solusi Kelolaa</h3><ul className="space-y-2 text-green-800">{solutions.map(s=><li key={s}>✓ {s}</li>)}</ul></Card></Container></section>

      <section className="py-12"><Container><SectionHeading title="Fitur Utama" description="Semua tools penting bisnis ada dalam satu aplikasi." /><div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{features.map(([t,d])=><Card key={t} className="hover:-translate-y-0.5 hover:shadow-md"><p className="text-xl">📊</p><h4 className="mt-2 font-bold">{t}</h4><p className="mt-2 text-sm text-brand-secondaryText">{d}</p><Button variant="outline" className="mt-4 w-full">Pelajari lebih lanjut</Button></Card>)}</div></Container></section>

      <section className="py-12"><Container className="space-y-6">{showcase.map((s,i)=><Card key={s} className="grid gap-4 md:grid-cols-2 md:items-center"><div className={i%2? 'md:order-2':''}><h3 className="text-2xl font-bold">{s}</h3><p className="mt-2 text-brand-secondaryText">Workflow rapi, cepat, dan cocok untuk operasional UMKM Indonesia.</p></div><div className={i%2? 'md:order-1':''}><div className="h-40 rounded-xl bg-slate-100" /></div></Card>)}</Container></section>

      <section className="py-12"><Container><SectionHeading title="Kelolaa untuk berbagai jenis usaha" /><div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{businessSolutions.map(s=><Card key={s}><h4 className='font-semibold'>{s}</h4></Card>)}</div></Container></section>

      <section className="py-12"><Container><SectionHeading title="Satu Harga. Semua Fitur." description="Tanpa paket ribet. Semua fitur utama tersedia dalam satu harga sederhana." /><Card className="mx-auto mt-8 max-w-2xl border-green-200 text-center"><p className="text-sm text-brand-secondaryText">Harga Transparan</p><h3 className="mt-2 text-2xl font-bold">Kelolaa Full Access</h3><p className="mt-2 text-3xl font-extrabold">Rp149.000 <span className="text-base font-medium">/ bulan</span></p><p className="text-brand-secondaryText">Rp1.490.000 / tahun • Hemat 2 bulan</p><ul className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm">{pricingFeatures.map(f=><li key={f}>✓ {f}</li>)}</ul><div className="mt-6 flex flex-wrap justify-center gap-3"><Button>Mulai Sekarang</Button><Button variant="outline">Coba Gratis 14 Hari</Button></div><p className="mt-4 text-xs text-brand-secondaryText">Tanpa kartu kredit • Bisa berhenti kapan saja • Cocok untuk UMKM Indonesia</p></Card></Container></section>

      <section className="py-12"><Container><SectionHeading title="Kenapa memilih Kelolaa?" /><div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">{valueProps.map(v=><Card key={v} className='py-4'>✓ {v}</Card>)}</div></Container></section>

      <section className="py-12"><Container><SectionHeading title="FAQ" /><div className="mx-auto mt-8 max-w-3xl space-y-3">{faqs.map(([q,a],i)=><Card key={q} className='p-0'><button className='flex w-full items-center justify-between p-4 text-left font-semibold' aria-expanded={openFaq===i} aria-controls={`faq-${i}`} onClick={()=>setOpenFaq(openFaq===i?null:i)}>{q}<span>{openFaq===i?'−':'+'}</span></button><div id={`faq-${i}`} className={`grid transition-all duration-300 ${openFaq===i?'grid-rows-[1fr]':'grid-rows-[0fr]'}`}><p className='overflow-hidden px-4 pb-4 text-sm text-brand-secondaryText'>{a}</p></div></Card>)}</div></Container></section>

      <section className="py-12"><Container><SectionHeading title="Blog Preview" /><div className="mt-8 grid gap-4 md:grid-cols-3">{blogs.map(b=><Card key={b}><p className='text-sm text-brand-secondaryText'>Artikel</p><h4 className='mt-2 font-bold'>{b}</h4></Card>)}</div></Container></section>

      <section className="bg-brand-navy py-16 text-white"><Container className="text-center"><h3 className="text-3xl font-bold">Bikin bisnis lebih rapi bersama Kelolaa.</h3><p className="mx-auto mt-3 max-w-2xl text-slate-300">Gabung dengan UMKM Indonesia yang ingin mengelola bisnis lebih mudah, rapi, dan efisien.</p><div className="mt-6 flex flex-wrap justify-center gap-3"><Button>Coba Gratis Sekarang</Button><Button variant="outline" className="border-white bg-transparent text-white hover:bg-white/10">Jadwalkan Demo</Button></div><p className="mt-4 text-xs text-slate-300">Gratis 14 hari • Tanpa kartu kredit • Bantuan pelanggan lokal</p></Container></section>
    </>
  );
}
