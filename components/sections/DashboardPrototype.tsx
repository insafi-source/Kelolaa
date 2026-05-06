'use client';

import { useState } from 'react';
import { Container } from '@/components/layout/Container';
import { Card } from '@/components/ui/Card';
import { sidebarMenus, summaryCards, cashSummary, activities, topProducts, dueReminders } from '@/data/dashboard';

export function DashboardPrototype() {
  const [open, setOpen] = useState(false);
  return (
    <main className="min-h-screen bg-slate-100 text-brand-navy">
      <div className="mx-auto flex max-w-[1440px]">
        <aside className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-brand-border bg-white p-4 shadow-sm transition-transform lg:static lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
          <p className="mb-6 text-xl font-extrabold">Kelolaa<span className="text-brand-primary">.</span></p>
          <nav className="space-y-1">{sidebarMenus.map((menu,idx)=><button key={menu} className={`w-full rounded-xl px-3 py-2 text-left text-sm ${idx===0?'bg-green-50 text-green-700':'text-brand-secondaryText hover:bg-slate-50'}`}>{menu}</button>)}</nav>
        </aside>
        <div className="flex-1">
          <header className="sticky top-0 z-30 border-b border-brand-border bg-white/95 backdrop-blur"><Container className="flex h-16 items-center gap-3"><button onClick={()=>setOpen(!open)} className="rounded-lg border border-brand-border p-2 lg:hidden focus-visible:ring-2 focus-visible:ring-brand-primary" aria-label="Open sidebar">☰</button><input placeholder="Cari transaksi, invoice, produk..." className="h-10 flex-1 rounded-xl border border-brand-border px-3 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20" /><button className="rounded-lg border border-brand-border p-2" aria-label="Notifikasi">🔔</button><input type="date" className="h-10 rounded-xl border border-brand-border px-3 text-sm" /><div className="rounded-xl bg-slate-100 px-3 py-2 text-sm">Alya • Owner</div></Container></header>
          <Container className="py-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{summaryCards.map((c)=><Card key={c.label}><p className="text-sm text-brand-secondaryText">{c.label}</p><p className="mt-2 text-2xl font-bold">{c.value}</p><p className="mt-1 text-sm text-green-600">{c.change}</p></Card>)}</div>
            <div className="mt-6 grid gap-4 lg:grid-cols-3"><Card className="lg:col-span-2"><h3 className="font-semibold">Grafik Penjualan</h3><div className="mt-4 h-56 rounded-xl bg-gradient-to-r from-green-100 via-white to-green-50 p-4 text-sm text-brand-secondaryText">Tren penjualan 30 hari terakhir (dummy chart).</div></Card><Card><h3 className="font-semibold">Ringkasan Kas</h3><ul className="mt-4 space-y-2 text-sm">{cashSummary.map(i=><li key={i.label} className="flex justify-between"><span className="text-brand-secondaryText">{i.label}</span><span className="font-semibold">{i.value}</span></li>)}</ul></Card></div>
            <div className="mt-4 grid gap-4 lg:grid-cols-3"><Card><h3 className="font-semibold">Aktivitas Terbaru</h3><ul className="mt-3 space-y-2 text-sm text-brand-secondaryText">{activities.map(a=><li key={a}>• {a}</li>)}</ul></Card><Card><h3 className="font-semibold">Produk Terlaris</h3><ul className="mt-3 space-y-2 text-sm">{topProducts.map(p=><li key={p.name} className="flex justify-between"><span>{p.name}</span><span className="font-semibold">{p.sold} terjual</span></li>)}</ul></Card><Card><h3 className="font-semibold">Pengingat Tagihan Jatuh Tempo</h3><ul className="mt-3 space-y-2 text-sm text-brand-secondaryText">{dueReminders.map(d=><li key={d}>• {d}</li>)}</ul></Card></div>
          </Container>
        </div>
      </div>
      {open ? <button className="fixed inset-0 z-30 bg-black/20 lg:hidden" onClick={()=>setOpen(false)} aria-label="close-sidebar" /> : null}
    </main>
  );
}
