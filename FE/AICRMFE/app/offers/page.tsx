"use client";

import { Gift, Sparkles, Megaphone, Target } from "lucide-react";

export default function OffersPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Offers & Loyalty</h1>
        <p className="text-muted-foreground mt-1">
          Drive sales with targeted promotions and rewards.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-8 rounded-[2.5rem]">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Gift size={20} className="text-primary" />
            Active Offers
          </h3>
          <div className="space-y-4">
            <PromoCard
              title="Eid Mubarak Combo"
              desc="10% off on Accessories with any smartphone purchase."
              code="EID2024"
            />
            <PromoCard
              title="Service Special"
              desc="Free tempered glass on screen replacement above ₹5000."
              code="REPAIR50"
            />
            <div className="p-8 border-2 border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center text-muted-foreground">
              <Megaphone size={32} className="mb-2 opacity-20" />
              <p className="text-sm font-bold">Create New Promotion</p>
            </div>
          </div>
        </div>

        <div className="glass-card p-8 rounded-[2.5rem]">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Target size={20} className="text-primary" />
            Loyalty Engine
          </h3>
          <div className="bg-primary/5 border border-primary/20 rounded-3xl p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-bold">Points Rule</p>
              <Sparkles size={16} className="text-primary" />
            </div>
            <p className="text-2xl font-black">₹100 = 1 Point</p>
            <p className="text-xs text-muted-foreground mt-2">
              Customers earn 1 point for every ₹100 spent on any transaction.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground">
              Redemption Tiers
            </h4>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 text-sm">
              <span>Bronze (100 pts)</span>
              <span className="font-bold">₹50 Off</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/10 text-sm border border-primary/20">
              <span className="text-primary">Silver (500 pts)</span>
              <span className="font-bold text-primary">₹300 Off</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PromoCard({ title, desc, code }: any) {
  return (
    <div className="p-6 rounded-3xl border border-white/10 bg-white/5 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full -mr-8 -mt-8 group-hover:scale-125 transition-transform" />
      <h4 className="text-lg font-bold mb-1">{title}</h4>
      <p className="text-xs text-muted-foreground mb-4">{desc}</p>
      <div className="inline-block px-3 py-1 rounded-lg bg-primary/20 border border-primary/20 text-primary font-mono text-xs font-bold">
        {code}
      </div>
    </div>
  );
}
