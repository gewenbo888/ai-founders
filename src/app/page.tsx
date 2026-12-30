"use client";

import { useMemo, useState } from "react";
import {
  FOUNDERS,
  COUNTRY_LABEL,
  CATEGORY_LABEL,
  type Country,
  type Category,
} from "@/lib/founders";

const COUNTRIES = Object.keys(COUNTRY_LABEL) as Country[];
const CATEGORIES = Object.keys(CATEGORY_LABEL) as Category[];

export default function Home() {
  const [q, setQ] = useState("");
  const [country, setCountry] = useState<Country | "ALL">("ALL");
  const [cat, setCat] = useState<Category | "ALL">("ALL");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return FOUNDERS.filter((f) => {
      if (country !== "ALL" && f.country !== country) return false;
      if (cat !== "ALL" && f.category !== cat) return false;
      if (query) {
        const hay = `${f.name} ${f.nameEn} ${f.company} ${f.desc} ${f.value}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [q, country, cat]);

  const top = filtered.filter((f) => f.rank <= 20);
  const rest = filtered.filter((f) => f.rank > 20);

  const rankClass = (r: number) =>
    r === 1 ? "gold" : r === 2 ? "silver" : r === 3 ? "bronze" : "";

  return (
    <main>
      {/* ---------- Hero ---------- */}
      <header className="hero">
        <div className="container">
          <div className="kicker">Psyverse · Data Snapshot 2026.08 · 综合影响力排序</div>
          <h1>
            Top <span className="mint">100</span>
            <br />
            AI <span className="outline">Founders</span>
          </h1>
          <p className="sub">
            全球最具影响力的 100 位 AI 创始人——按公司估值 / 市值、行业话语权与技术贡献综合排序。
            覆盖中美欧日韩印以等 11 个地区，从 OpenAI、Nvidia、DeepMind 到 DeepSeek、月之暗面与新一代开源建设者。
          </p>
          <div className="meta-row">
            <span className="chip">数据截至 2026-08-10</span>
            <span className="chip">100 位创始人</span>
            <span className="chip">Top 20 深度档案</span>
            <span className="chip">估值均为公开报道值</span>
          </div>
        </div>
      </header>

      {/* ---------- Filter bar ---------- */}
      <div className="filterbar">
        <div className="container">
          <div className="filter-inner">
            <label className="search">
              <span>⌕</span>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="搜索姓名 / 公司 / 关键词…"
              />
            </label>
            <div className="seg" role="group" aria-label="地区筛选">
              <button className={country === "ALL" ? "on" : ""} onClick={() => setCountry("ALL")}>
                ALL
              </button>
              {COUNTRIES.map((c) => (
                <button
                  key={c}
                  className={country === c ? "on" : ""}
                  onClick={() => setCountry(country === c ? "ALL" : c)}
                >
                  {c} · {COUNTRY_LABEL[c]}
                </button>
              ))}
            </div>
            <div className="seg" role="group" aria-label="类别筛选">
              <button className={cat === "ALL" ? "on" : ""} onClick={() => setCat("ALL")}>
                全部
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  className={cat === c ? "on" : ""}
                  onClick={() => setCat(cat === c ? "ALL" : c)}
                >
                  {CATEGORY_LABEL[c]}
                </button>
              ))}
            </div>
          </div>
          <div className="count-line">
            显示 <b>{filtered.length}</b> / {FOUNDERS.length} 位
            {country !== "ALL" && <> · 地区：{COUNTRY_LABEL[country]}</>}
            {cat !== "ALL" && <> · 类别：{CATEGORY_LABEL[cat]}</>}
          </div>
        </div>
      </div>

      <div className="container">
        {filtered.length === 0 ? (
          <div className="empty">
            没有匹配结果
            <br />
            <br />
            换个关键词或清除筛选试试
          </div>
        ) : (
          <>
            {/* ---------- Top 20 ---------- */}
            {top.length > 0 && (
              <section>
                <div className="section-head">
                  <h2>
                    Top <em>20</em> — 深度档案
                  </h2>
                  <span className="en">In-Depth Dossiers</span>
                </div>
                {top.map((f) => (
                  <article key={f.rank} className={`card ${rankClass(f.rank)}`}>
                    <div className="rank">{String(f.rank).padStart(2, "0")}</div>
                    <div className="head">
                      <div className="name">{f.name}</div>
                      <div className="name-en">{f.nameEn}</div>
                      <div className="company">{f.company}</div>
                      <div className="tags">
                        <span className={`tag ${f.country.toLowerCase()}`}>
                          {COUNTRY_LABEL[f.country]}
                        </span>
                        <span className="tag">{CATEGORY_LABEL[f.category]}</span>
                      </div>
                    </div>
                    <div>
                      <div className="value">{f.value}</div>
                      <ul>
                        {(f.detail ?? [f.desc]).map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </section>
            )}

            {/* ---------- 21-100 ---------- */}
            {rest.length > 0 && (
              <section>
                <div className="section-head">
                  <h2>
                    #{top.length > 0 ? 21 : 1}–{100} <em>名录</em>
                  </h2>
                  <span className="en">The Field · 21–100</span>
                </div>
                <div className="rows">
                  {rest.map((f) => (
                    <div key={f.rank} className="row">
                      <div className="rank">{f.rank}</div>
                      <div className="who">
                        <span className="name">{f.name}</span>
                        <span className="name-en">{f.nameEn}</span>
                        <span className="company">{f.company}</span>
                      </div>
                      <div className="tags">
                        <span className={`tag ${f.country.toLowerCase()}`}>
                          {COUNTRY_LABEL[f.country]}
                        </span>
                        <span className="tag">{CATEGORY_LABEL[f.category]}</span>
                      </div>
                      <div className="desc">{f.desc}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>

      {/* ---------- Footer ---------- */}

      <section id="psyverse-sovereign-funnel" className="mx-auto max-w-6xl px-6 py-8 mt-8 border-t border-current/15">
        <div className="font-mono text-[11px] uppercase tracking-[0.16em] opacity-70 mb-2">
          SOVEREIGN STACK · 零抽成直结收银台
        </div>
        <h2 className="text-xl sm:text-2xl font-semibold mb-2">
          别再让 12% 平台抽成吞噬你的现金流 · Stop Losing $400+/mo on 12% Platform Fees
        </h2>
        <p className="text-sm opacity-80 max-w-3xl mb-4 leading-relaxed">
          After 30 days testing 110 live x402 APIs, start with the $9 Top-5 Starter Pack or unlock all 108 self-hosted kits ($59 vs $2,252, save $2,193) + 180k-word Reality Sovereignty OS ($29), 0% platform cut. · 先花 $9 入手核心 5 件套体验版，或解锁 110 款 AI 接口与 108 套源码合辑（$59 对比 $2,252）加《现实主权》（¥99/$29）。
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-3">
          <a href="https://psyverse.fun/pay?src=ai-founders&sku=master" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-current/20 px-4 py-3 hover:border-current/50 transition">
            <div className="font-mono text-[10px] uppercase tracking-wider opacity-65">FLAGSHIP · ¥99 / $29</div>
            <div className="text-sm font-semibold mt-1">Reality Sovereignty 《现实主权》→</div>
          </a>
          <a href="https://psyverse.fun/pay?src=ai-founders&sku=sovereign-ai&tier=starter#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-emerald-500/40 px-4 py-3 hover:border-emerald-400/70 transition">
            <div className="font-mono text-[10px] uppercase tracking-wider opacity-75">STARTER · $9 ENTRY</div>
            <div className="text-sm font-semibold mt-1">$9 Top-5 Starter Pack →</div>
          </a>
          <a href="https://psyverse.fun/pay?src=ai-founders&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-current/20 px-4 py-3 hover:border-current/50 transition">
            <div className="font-mono text-[10px] uppercase tracking-wider opacity-65">ALL-108-KIT · $59 VS $2,252</div>
            <div className="text-sm font-semibold mt-1">110 x402 APIs &amp; 108 Kits →</div>
          </a>
          <a href="https://ai-for-money.psyverse.fun/?src=ai-founders" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-current/20 px-4 py-3 hover:border-current/50 transition">
            <div className="font-mono text-[10px] uppercase tracking-wider opacity-65">PLAYBOOKS · 34 TESTED</div>
            <div className="text-sm font-semibold mt-1">AI for Money 方案库 →</div>
          </a>
        </div>
        <div className="font-mono text-xs opacity-75">
          0%-cut settlement (Base USDC · Alipay · WeChat · PayPal): 
          <a href="https://psyverse.fun/payment?src=ai-founders" target="_blank" rel="noopener noreferrer" className="underline">psyverse.fun/payment</a>
        </div>
      </section>

      <footer>
        <div className="container inner">
          <div className="sig">Psyverse · AI Founders Index</div>
          <p>
            排名依据：公司估值 / 市值（约 60%）+ 行业话语权 + 技术贡献。数据收集于 2026 年 8 月，
            来自公开报道（CNBC、Bloomberg、Reuters、TechCrunch、21 财经、36 氪、证券时报等）。
          </p>
          <p className="note">
            估值均为公开报道值，谈判中 / 单一信源的已标注「待核实」。科技公司市值波动剧烈，均为检索时点数据。
            部分人物信息以公司层面报道为主。本页面仅供信息参考，不构成投资建议。
          </p>
          <p>
            Part of <a href="https://psyverse.fun" target="_blank" rel="noreferrer">Psyverse</a> — a
            universe of knowledge maps by{" "}
            <a href="https://psyverse.fun" target="_blank" rel="noreferrer">Gewenbo</a>
          </p>
        </div>
      </footer>
    </main>
  );
}
