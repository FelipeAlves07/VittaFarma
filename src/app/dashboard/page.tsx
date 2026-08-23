"use client";

import Header from "@/components/Header";
import {
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  Users,
  Package,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Clock,
  Zap,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import { vendasSemana, vendasHorario, alertas, vendas } from "@/lib/data";

const COLORS = { teal: "#0d9488", light: "#99f6e4" };

export default function DashboardPage() {
  const alertasUrgentes = alertas.filter((a) => a.nivel === "urgente" && !a.lido);
  const ultimasVendas = vendas.slice(0, 6);

  return (
    <>
      <Header titulo="Central Operacional" subtitulo="Visão operacional · Unidade Centro" />

      <div className="flex-1 p-4 md:p-6 space-y-5">
        {/* ── Greeting + Hero KPI ── */}
        <div className="flex flex-col md:flex-row gap-5">
          {/* Left: Greeting + Revenue */}
          <div className="flex-1 surface-elevated p-6">
            <p className="text-[13px] text-gray-400 mb-1">Bom dia, Patrícia</p>
            <p className="text-[28px] font-bold text-gray-900 tracking-tight leading-none mb-1">
              R$ 2.235,20
            </p>
            <div className="flex items-center gap-1.5 mt-2">
              <span className="flex items-center gap-0.5 text-[12px] font-semibold text-emerald-600">
                <ArrowUpRight size={13} /> +12,5%
              </span>
              <span className="text-[12px] text-gray-400">vs. ontem</span>
            </div>

            <div className="mt-5 h-[160px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={vendasSemana}>
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0d9488" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="dia" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{ background: "#1e293b", border: "none", borderRadius: "8px", fontSize: "12px", color: "white" }}
                    formatter={(value) => [`R$ ${Number(value).toFixed(2)}`, ""]}
                    labelStyle={{ color: "#94a3b8" }}
                  />
                  <Area type="monotone" dataKey="valor" stroke="#0d9488" strokeWidth={2} fill="url(#g1)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right: Health Score + Operations */}
          <div className="w-full md:w-[340px] flex flex-col gap-4">
            {/* Health Score */}
            <div className="surface-dark p-5">
              <div className="flex items-center gap-2 mb-4">
                <Activity size={14} className="text-primary-400" />
                <span className="text-[12px] font-medium text-gray-300">Saúde da Operação</span>
              </div>
              <div className="flex items-center gap-5">
                <div className="progress-ring">
                  <svg width="90" height="90">
                    <circle className="ring-bg" cx="45" cy="45" r="38" strokeWidth="6" />
                    <circle
                      className="ring-fill"
                      cx="45" cy="45" r="38"
                      strokeWidth="6"
                      stroke="#14b8a6"
                      strokeDasharray={238.76}
                      strokeDashoffset={14.33}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-[22px] font-bold text-white leading-none">94</span>
                    <span className="text-[9px] text-gray-400 mt-0.5">/100</span>
                  </div>
                </div>
                <div className="flex-1 space-y-2.5">
                  {[
                    { label: "Estoque", pct: 92, color: "bg-emerald-400" },
                    { label: "Validades", pct: 88, color: "bg-amber-400" },
                    { label: "Caixa", pct: 100, color: "bg-primary-400" },
                    { label: "Abastecimento", pct: 85, color: "bg-blue-400" },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between mb-1">
                        <span className="text-[11px] text-gray-400">{item.label}</span>
                        <span className="text-[11px] font-medium text-gray-300">{item.pct}%</span>
                      </div>
                      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Operations Quick Stats */}
            <div className="surface-elevated p-5">
              <div className="flex items-center gap-2 mb-4">
                <Zap size={14} className="text-primary-500" />
                <span className="text-[12px] font-medium text-gray-500">Painel Operacional</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { val: "47", label: "Vendas", color: "text-gray-900" },
                  { val: "38", label: "Clientes", color: "text-gray-900" },
                  { val: "156", label: "Itens", color: "text-gray-900" },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <p className={`text-[22px] font-bold ${s.color} leading-none`}>{s.val}</p>
                    <p className="text-[10px] text-gray-400 mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Middle Row: Alerts + Stock Health + Activity ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Central de Alertas */}
          <div className="surface-elevated p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse-dot" />
                <span className="text-[13px] font-semibold text-gray-800">Central de Alertas</span>
              </div>
              <a href="/alertas" className="text-[11px] text-primary-600 font-medium hover:text-primary-700">
                Ver todos →
              </a>
            </div>
            <div className="space-y-2.5">
              {alertasUrgentes.length === 0 ? (
                <p className="text-[13px] text-gray-400 text-center py-6">Sem alertas urgentes</p>
              ) : (
                alertasUrgentes.slice(0, 4).map((a) => (
                  <div key={a.id} className="flex items-start gap-3 p-3 rounded-lg bg-red-50/60 border border-red-100">
                    <AlertTriangle size={14} className="text-red-500 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-[12px] text-gray-700 leading-snug">{a.mensagem}</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="chip chip-danger text-[10px] py-0.5 px-1.5">{a.tipo}</span>
                        <span className="text-[10px] text-gray-400">{a.data}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Saúde do Estoque */}
          <div className="surface-elevated p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[13px] font-semibold text-gray-800">Saúde do Estoque</span>
              <span className="text-[11px] text-gray-400">Tempo real</span>
            </div>
            <div className="flex items-center gap-4 mb-5">
              <div className="flex-1">
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-full" style={{ width: "94%" }} />
                </div>
              </div>
              <span className="text-[18px] font-bold text-primary-700">94%</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { val: "3", label: "Críticos", dot: "status-dot-red" },
                { val: "8", label: "Vencendo", dot: "status-dot-amber" },
                { val: "2", label: "Sem estoque", dot: "status-dot-red" },
              ].map((s) => (
                <div key={s.label} className="surface-sunken p-3 text-center">
                  <div className="flex items-center justify-center gap-1.5 mb-1">
                    <span className={`status-dot ${s.dot}`} />
                    <span className="text-[18px] font-bold text-gray-900">{s.val}</span>
                  </div>
                  <p className="text-[10px] text-gray-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Atividade Recente */}
          <div className="surface-elevated p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[13px] font-semibold text-gray-800">Atividade Recente</span>
              <div className="flex items-center gap-1 text-[11px] text-gray-400">
                <Clock size={12} />
                Hoje
              </div>
            </div>
            <div className="space-y-0">
              {ultimasVendas.slice(0, 5).map((v, i) => (
                <div key={v.id} className={`flex items-center gap-3 py-2.5 ${i < 4 ? "border-b border-gray-50" : ""}`}>
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <ShoppingCart size={13} className="text-gray-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-medium text-gray-700 truncate">
                      {v.cliente || "Consumidor Final"}
                    </p>
                    <p className="text-[10px] text-gray-400">{v.hora} · {v.itens} itens</p>
                  </div>
                  <span className="text-[13px] font-semibold text-gray-800">R$ {v.valor.toFixed(0)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom: Sales by Hour + Categories ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 surface-elevated p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[13px] font-semibold text-gray-800">Vendas por Horário</span>
              <div className="flex gap-1">
                {["Hoje", "Semana", "Mês"].map((t) => (
                  <button key={t} className={`chip text-[11px] ${t === "Hoje" ? "chip-active" : "chip-default"}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={vendasHorario} barCategoryGap="30%">
                  <XAxis dataKey="horario" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{ background: "#1e293b", border: "none", borderRadius: "8px", fontSize: "12px", color: "white" }}
                    formatter={(value) => [`${Number(value)} vendas`, ""]}
                    cursor={{ fill: "rgba(20,184,166,0.06)" }}
                  />
                  <Bar dataKey="vendas" fill="#14b8a6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="surface-elevated p-5">
            <span className="text-[13px] font-semibold text-gray-800 block mb-4">Resumo do Dia</span>
            <div className="space-y-3">
              {[
                { label: "Faturamento", value: "R$ 2.235,20", up: true, pct: "+12,5%" },
                { label: "Ticket Médio", value: "R$ 47,56", up: true, pct: "+3,1%" },
                { label: "Devoluções", value: "R$ 0,00", up: true, pct: "0%" },
                { label: "Caixas Abertos", value: "2", neutral: true },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <span className="text-[12px] text-gray-500">{item.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-semibold text-gray-800">{item.value}</span>
                    {item.pct && (
                      <span className={`text-[10px] font-medium ${item.up ? "text-emerald-600" : "text-red-500"}`}>
                        {item.pct}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
