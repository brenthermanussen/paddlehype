"use client";
import React, { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, ExternalLink, Info, LineChart, Search, Star } from "lucide-react";
import { motion } from "framer-motion";

/**
 * Drop this file into a Next.js app (app directory) or any React project.
 * Assumes shadcn/ui + Tailwind are set up. Replace the mock `paddles` array with API data.
 * The "Buy" button demonstrates affiliate tracking.
 */

// --- Mock data: shape mirrors the proposed backend schema ---
const paddles = [
  {
    id: "p-001",
    brand: "Selkirk",
    model: "Vanguard Power Air S2",
    price: 249.99,
    weightOz: 8.1,
    core: "Polymer Honeycomb",
    face: "Carbon Fiber",
    swingWeight: 120,
    releaseDate: "2024-03-01",
    popularityScore: 88.6, // 0-100 — computed from views/recency (see backend spec)
    yt: { totalViews: 1823450, reviewCount: 37, lastReviewAt: "2025-08-20" },
    pros: ["Explosive power", "Large sweet spot"],
    cons: ["Less control at net"],
    consensus: "A power-first paddle with enough forgiveness for advancing players.",
    retailers: [
      { name: "JustPaddles", url: "https://example.com/jp?aff=YOURCODE&p=p-001" },
      { name: "PickleballCentral", url: "https://example.com/pbc?aff=YOURCODE&p=p-001" },
    ],
  },
  {
    id: "p-002",
    brand: "Joola",
    model: "Hyperion CFS 16",
    price: 219.99,
    weightOz: 8.0,
    core: "Polymer Honeycomb",
    face: "Carbon Friction Surface",
    swingWeight: 117,
    releaseDate: "2023-11-10",
    popularityScore: 83.2,
    yt: { totalViews: 1314000, reviewCount: 41, lastReviewAt: "2025-07-14" },
    pros: ["Great spin", "Balanced power/control"],
    cons: ["Edge durability complaints"],
    consensus: "Spin machine with a familiar Hyperion feel for doubles and singles.",
    retailers: [
      { name: "Amazon", url: "https://amazon.com/dp/ASIN?tag=YOURTAG" },
      { name: "JustPaddles", url: "https://example.com/jp?aff=YOURCODE&p=p-002" },
    ],
  },
  {
    id: "p-003",
    brand: "Six Zero",
    model: "Double Black Diamond 16",
    price: 199.0,
    weightOz: 7.9,
    core: "Polymer Honeycomb",
    face: "Raw Carbon",
    swingWeight: 115,
    releaseDate: "2025-02-01",
    popularityScore: 91.1,
    yt: { totalViews: 2120000, reviewCount: 29, lastReviewAt: "2025-08-28" },
    pros: ["Top-tier spin", "Great dwell time"],
    cons: ["Slightly head-heavy"],
    consensus: "Tour-level spin and feel; excellent value under $200.",
    retailers: [
      { name: "PickleballCentral", url: "https://example.com/pbc?aff=YOURCODE&p=p-003" },
    ],
  },
];

const Pill: React.FC<{ children: React.ReactNode }>=({ children })=> (
  <span className="px-2 py-1 rounded-full bg-muted text-xs">{children}</span>
);

const numberFmt = (n: number) => new Intl.NumberFormat().format(n);

export default function PaddleCompare() {
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState(300);
  const [sortKey, setSortKey] = useState("popularity");
  const [minPopularity, setMinPopularity] = useState(0);

  const filtered = useMemo(() => {
    return paddles
      .filter(p => (p.brand+" "+p.model).toLowerCase().includes(search.toLowerCase()))
      .filter(p => p.price <= maxPrice)
      .filter(p => p.popularityScore >= minPopularity)
      .sort((a,b)=>{
        switch (sortKey) {
          case "price": return a.price - b.price;
          case "weight": return a.weightOz - b.weightOz;
          case "views": return (b.yt.totalViews - a.yt.totalViews);
          default: return b.popularityScore - a.popularityScore;
        }
      });
  }, [search, maxPrice, sortKey, minPopularity]);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Compare Pickleball Paddles</h1>
          <p className="text-muted-foreground">Auto-ranked by YouTube hype + fresh reviews. Quick filters. Honest summaries.</p>
        </div>
        <div className="hidden md:flex items-center gap-3">
          <Badge className="text-sm"><LineChart className="w-3 h-3 mr-1"/> Live Popularity</Badge>
          <Badge variant="secondary" className="text-sm"><Info className="w-3 h-3 mr-1"/> FTC Disclosures</Badge>
        </div>
      </motion.div>

      {/* Controls */}
      <Card className="shadow-sm">
        <CardContent className="p-4 grid md:grid-cols-4 gap-4">
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4"/>
            <Input placeholder="Search brand or model" value={search} onChange={(e)=>setSearch(e.target.value)} />
          </div>
          <div>
            <div className="text-sm mb-2">Max Price: ${maxPrice}</div>
            <Slider value={[maxPrice]} onValueChange={(v)=>setMaxPrice(v[0])} min={50} max={350} step={10} />
          </div>
          <div>
            <div className="text-sm mb-2">Min Popularity Score: {minPopularity}</div>
            <Slider value={[minPopularity]} onValueChange={(v)=>setMinPopularity(v[0])} min={0} max={100} step={5} />
          </div>
          <div>
            <Select value={sortKey} onValueChange={setSortKey}>
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popularity">Popularity</SelectItem>
                <SelectItem value="price">Price</SelectItem>
                <SelectItem value="weight">Weight (oz)</SelectItem>
                <SelectItem value="views">YouTube Views</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2 pr-4">Paddle</th>
              <th className="py-2 pr-4">Specs</th>
              <th className="py-2 pr-4">YouTube</th>
              <th className="py-2 pr-4">Consensus</th>
              <th className="py-2 pr-4">Price</th>
              <th className="py-2 pr-4">Buy</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} className="border-b align-top">
                <td className="py-3 pr-4">
                  <div className="font-medium">{p.brand} {p.model}</div>
                  <div className="flex gap-2 mt-1 text-xs text-muted-foreground">
                    <Pill><Star className="inline w-3 h-3 mr-1"/>Popularity {p.popularityScore.toFixed(1)}</Pill>
                    <Pill>Released {new Date(p.releaseDate).toLocaleDateString()}</Pill>
                  </div>
                </td>
                <td className="py-3 pr-4 text-xs">
                  <div>Weight: {p.weightOz.toFixed(1)} oz</div>
                  <div>Swing Wt: {p.swingWeight}</div>
                  <div>Core: {p.core}</div>
                  <div>Face: {p.face}</div>
                </td>
                <td className="py-3 pr-4 text-xs">
                  <div>Total views: {numberFmt(p.yt.totalViews)}</div>
                  <div>Reviews: {p.yt.reviewCount}</div>
                  <div>Last review: {new Date(p.yt.lastReviewAt).toLocaleDateString()}</div>
                </td>
                <td className="py-3 pr-4 text-xs max-w-md">
                  <div className="font-medium mb-1">TL;DR</div>
                  <ul className="list-disc ml-4 space-y-1">
                    {p.pros.map((x,i)=>(<li key={i}>+ {x}</li>))}
                    {p.cons.map((x,i)=>(<li key={i}>− {x}</li>))}
                  </ul>
                  <div className="mt-2 italic text-muted-foreground">{p.consensus}</div>
                </td>
                <td className="py-3 pr-4 font-semibold">${p.price.toFixed(2)}</td>
                <td className="py-3 pr-4">
                  <div className="flex flex-col gap-2">
                    {p.retailers.map((r, idx)=> (
                      <a key={idx} href={`${r.url}&src=compare&pid=${p.id}`} target="_blank" rel="noopener noreferrer">
                        <Button className="w-full group">
                          <ExternalLink className="w-4 h-4 mr-2 group-hover:translate-x-0.5 transition-transform"/>
                          {r.name}
                        </Button>
                      </a>
                    ))}
                    <div className="text-[10px] text-muted-foreground mt-1 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3"/> Purchases may support us at no extra cost.
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Disclosure */}
      <div className="text-xs text-muted-foreground pt-2">
        * We use public YouTube metrics and summarize third‑party reviews. Rankings are automated and refreshed on a schedule. <a href="#" className="underline">Learn more</a>.
      </div>
    </div>
  );
}
