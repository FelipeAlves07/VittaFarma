"use client";

import Header from "@/components/Header";
import { TrendingUp, TrendingDown, Wallet, CreditCard, Banknote, ArrowUpRight, ArrowDownRight } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";

const meses = [
  { mes: "Jul", receita: 52000, despesa: 18000 },
  { mes: "Ago", receita: 58000, despesa: 19500 },
  { mes: "Set", receita: 55000, despesa: 20000 },
  { mes: "Out", receita: 61000, despesa: 21000 },
  { mes: "Nov", receita: 64000, despesa: 22500 },
  { mes: "Dez", receita: 67890, despesa: 23456 },
];

const pagamentos = [
  { nome: "PIX", valor: 42, cor: "#0d9488" },
  { nome: "Débito", valor: 25, cor: "#3b82f6" },
  { nome: "Crédito", valor: 20, cor: "#8b5cf6" },
  { nome: "Dinheiro", valor: 13, cor: "#f59e0b" },
];

const COLORS = ["#0d9488", "#3b82f6", "#8b5cf6", "#f59e0b"];

export default function FinanceiroPage() {
  return (
    <>
      <Header titulo="Financeiro" subtitulo="Relatório executivo do período" />

      <div className="flex-1 p-4 md:p-6 space-y-5">
        {/* Hero Revenue */}
        <div className="surface-elevated p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-[12px] text-gray-400 uppercase tracking-wider font-medium mb-1">Resultado do Período</p>
              <p className="text-[36px] md:text-[42px] font-bold text-gray-900 tracking-tight leading-none">
                R$ 38.888,40
              </p>
              <div className="flex items-center gap-3 mt-3">
                <span className="flex items-center gap-1 text-[13px] font-semibold text-emerald-600">
                  <ArrowUpRight size={14} /> +8,2% vs. mês anterior
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              {["Hoje", "Semana", "Mês", "Ano"].map((t) => (
                <button key={t} className={`chip text-[11px] ${t === "Mês" ? "chip-active" : "chip-default"}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Revenue Breakdown */}
          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100">
            {[
              { label: "Receita", value: "R$ 67.890,50", icon: <TrendingUp size={15} />, color: "text-emerald-600", bg: "bg-emerald-50" },
              { label: "Custos", value: "R$ 23.456,80", icon: <TrendingDown size={15} />, color: "text-red-500", bg: "bg-red-50" },
              { label: "Margem", value: "57,1%", icon: <Wallet size={15} />, color: "text-primary-700", bg: "bg-primary-50" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${item.bg} ${item.color}`}>
                  {item.icon}
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">{item.label}</p>
                  <p className="text-[16px] font-bold text-gray-900 leading-tight">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Main Chart */}
          <div className="lg:col-span-2 surface-elevated p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[13px] font-semibold text-gray-800">Fluxo Financeiro</span>
              <span className="text-[11px] text-gray-400">Últimos 6 meses</span>
            </div>
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={meses} barCategoryGap="25%">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="mes" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                  <Tooltip
                    contentStyle={{ background: "#1e293b", border: "none", borderRadius: "8px", fontSize: "12px", color: "white" }}
                    formatter={(value, name) => [`R$ ${Number(value).toLocaleString("pt-BR")}`, name === "receita" ? "Receita" : "Custo"]}
                    cursor={{ fill: "rgba(20,184,166,0.04)" }}
                  />
                  <Bar dataKey="receita" fill="#0d9488" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="despesa" fill="#e5e7eb" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Payment Breakdown */}
          <div className="surface-elevated p-5">
            <span className="text-[13px] font-semibold text-gray-800 block mb-4">Formas de Pagamento</span>
            <div className="h-[180px] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pagamentos} cx="50%" cy="50%" innerRadius={50} outerRadius={78} dataKey="valor" paddingAngle={4}>
                    {pagamentos.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ background: "#1e293b", border: "none", borderRadius: "8px", fontSize: "12px", color: "white" }}
                    formatter={(value) => [`${Number(value)}%`]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-2">
              {pagamentos.map((p, i) => (
                <div key={p.nome} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                    <span className="text-[12px] text-gray-600">{p.nome}</span>
                  </div>
                  <span className="text-[12px] font-semibold text-gray-800">{p.valor}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom: Comparison + Accounts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Comparative */}
          <div className="surface-elevated p-5">
            <span className="text-[13px] font-semibold text-gray-800 block mb-4">Evolução da Receita</span>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={meses}>
                  <defs>
                    <linearGradient id="gRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0d9488" stopOpacity={0.12} />
                      <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="mes" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{ background: "#1e293b", border: "none", borderRadius: "8px", fontSize: "12px", color: "white" }}
                    formatter={(value) => [`R$ ${Number(value).toLocaleString("pt-BR")}`, "Receita"]}
                  />
                  <Area type="monotone" dataKey="receita" stroke="#0d9488" strokeWidth={2} fill="url(#gRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Accounts */}
          <div className="surface-elevated p-5">
            <span className="text-[13px] font-semibold text-gray-800 block mb-4">Contas</span>
            <div className="space-y-3">
              {[
                { label: "Contas a Pagar", value: "R$ 12.345,60", pct: 35, color: "bg-red-400", icon: <ArrowDownRight size={14} className="text-red-500" /> },
                { label: "Contas a Receber", value: "R$ 8.765,40", pct: 25, color: "bg-emerald-400", icon: <ArrowUpRight size={14} className="text-emerald-500" /> },
                { label: "Folha de Pagamento", value: "R$ 4.500,00", pct: 13, color: "bg-blue-400", icon: <CreditCard size={14} className="text-blue-500" /> },
                { label: "Aluguel", value: "R$ 2.800,00", pct: 8, color: "bg-amber-400", icon: <Banknote size={14} className="text-amber-500" /> },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      {item.icon}
                      <span className="text-[12px] text-gray-600">{item.label}</span>
                    </div>
                    <span className="text-[13px] font-semibold text-gray-800">{item.value}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.pct}%` }} />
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
