"use client";

import Header from "@/components/Header";
import { ShoppingCart, Package, Boxes, CalendarClock, Users, BarChart3, UserCog, ArrowUpRight } from "lucide-react";

const relatorios = [
  { id: "vendas", titulo: "Vendas", desc: "Análise de vendas por período e operador", icon: <ShoppingCart size={20} />, color: "bg-primary-50 text-primary-600", stats: ["147 vendas/mês", "R$ 22.345 faturados", "Ticket médio R$ 47,56"] },
  { id: "produtos", titulo: "Produtos", desc: "Ranking de saída e performance", icon: <Package size={20} />, color: "bg-blue-50 text-blue-600", stats: ["20 produtos", "7 categorias", "312 itens/mês"] },
  { id: "estoque", titulo: "Estoque", desc: "Posição e alertas de reposição", icon: <Boxes size={20} />, color: "bg-amber-50 text-amber-600", stats: ["3 críticos", "2 sem estoque", "R$ 45.678 em estoque"] },
  { id: "validades", titulo: "Validades", desc: "Controle por lote com projeção", icon: <CalendarClock size={20} />, color: "bg-red-50 text-red-600", stats: ["2 vencidos", "1 em 30 dias", "5 em 90 dias"] },
  { id: "clientes", titulo: "Clientes", desc: "Frequência e lifetime value", icon: <Users size={20} />, color: "bg-purple-50 text-purple-600", stats: ["10 ativos", "Ticket R$ 68,42", "89 compras/mês"] },
  { id: "financeiro", titulo: "Financeiro", desc: "Resultado e fluxo de caixa", icon: <BarChart3 size={20} />, color: "bg-emerald-50 text-emerald-600", stats: ["Receita R$ 67.890", "Despesas R$ 23.456", "Margem 57,1%"] },
  { id: "operadores", titulo: "Operadores", desc: "Performance individual", icon: <UserCog size={20} />, color: "bg-orange-50 text-orange-600", stats: ["6 operadores", "Melhor: Camila R.", "67 vendas/dia"] },
];

export default function RelatoriosPage() {
  return (
    <>
      <Header titulo="Relatórios" subtitulo="Central de análises" />
      <div className="flex-1 p-4 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {relatorios.map((r) => (
            <div key={r.id} className="surface-elevated p-5 hover:shadow-md transition-all cursor-pointer group">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${r.color}`}>{r.icon}</div>
                <ArrowUpRight size={16} className="text-gray-300 group-hover:text-primary-500 transition-colors" />
              </div>
              <h3 className="text-[14px] font-semibold text-gray-800 mb-1">{r.titulo}</h3>
              <p className="text-[12px] text-gray-400 mb-3">{r.desc}</p>
              <div className="space-y-1.5">
                {r.stats.map((s, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <div className="w-1 h-1 bg-primary-400 rounded-full" />
                    <span className="text-[11px] text-gray-500">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
