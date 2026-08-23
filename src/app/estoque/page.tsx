"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { Search, Package, AlertTriangle, ArrowUpDown, TrendingDown, Boxes, DollarSign } from "lucide-react";
import { produtos } from "@/lib/data";

type StatusFiltro = "todos" | "normal" | "baixo" | "critico" | "sem_estoque";

export default function EstoquePage() {
  const [search, setSearch] = useState("");
  const [filtroStatus, setFiltroStatus] = useState<StatusFiltro>("todos");
  const [ordenacao, setOrdenacao] = useState<"nome" | "estoque">("nome");

  const filtrados = produtos
    .filter((p) => {
      const matchSearch = p.nome.toLowerCase().includes(search.toLowerCase());
      const matchStatus = filtroStatus === "todos" || p.status === filtroStatus;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      if (ordenacao === "estoque") return a.estoqueAtual - b.estoqueAtual;
      return a.nome.localeCompare(b.nome);
    });

  const totalEstoque = produtos.reduce((a, p) => a + p.estoqueAtual, 0);
  const valorEstoque = produtos.reduce((a, p) => a + p.preco * p.estoqueAtual, 0);
  const criticos = produtos.filter((p) => p.status === "critico" || p.status === "sem_estoque").length;
  const saude = Math.round(((produtos.filter((p) => p.status === "normal").length) / produtos.length) * 100);

  return (
    <>
      <Header titulo="Inventário" subtitulo="Gestão profissional de estoque" />

      <div className="flex-1 p-4 md:p-6 space-y-5">
        {/* KPI Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Saúde do Estoque", value: `${saude}%`, icon: <Boxes size={16} />, color: "text-emerald-600", bg: "bg-emerald-50" },
            { label: "Cobertura", value: `${totalEstoque} un.`, icon: <Package size={16} />, color: "text-gray-700", bg: "bg-gray-100" },
            { label: "Itens Críticos", value: criticos.toString(), icon: <AlertTriangle size={16} />, color: "text-red-600", bg: "bg-red-50" },
            { label: "Valor em Estoque", value: `R$ ${(valorEstoque / 1000).toFixed(0)}k`, icon: <DollarSign size={16} />, color: "text-primary-700", bg: "bg-primary-50" },
          ].map((kpi) => (
            <div key={kpi.label} className="surface-elevated p-4">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${kpi.bg} ${kpi.color} mb-3`}>
                {kpi.icon}
              </div>
              <p className="text-[20px] font-bold text-gray-900 leading-none">{kpi.value}</p>
              <p className="text-[11px] text-gray-400 mt-1">{kpi.label}</p>
            </div>
          ))}
        </div>

        {/* Search + Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar produto..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-9"
            />
          </div>
          <button
            onClick={() => setOrdenacao(ordenacao === "estoque" ? "nome" : "estoque")}
            className="btn-outline"
          >
            <ArrowUpDown size={14} />
            {ordenacao === "estoque" ? "Menor Estoque" : "A-Z"}
          </button>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {(["todos", "normal", "baixo", "critico", "sem_estoque"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFiltroStatus(status)}
              className={`chip ${filtroStatus === status ? "chip-active" : "chip-default"}`}
            >
              {status === "todos" ? "Todos" : status === "sem_estoque" ? "Sem Estoque" : status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {/* Dense Table */}
        <div className="surface-elevated overflow-hidden">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Produto</th>
                  <th>EAN</th>
                  <th className="hidden lg:table-cell">Fabricante</th>
                  <th>Estoque</th>
                  <th className="hidden md:table-cell">Mínimo</th>
                  <th className="hidden md:table-cell">Reservado</th>
                  <th>Lote</th>
                  <th className="hidden lg:table-cell">Validade</th>
                  <th>Preço</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtrados.map((p) => {
                  const estoquePct = Math.min(100, (p.estoqueAtual / Math.max(p.estoqueMinimo * 2, 1)) * 100);
                  return (
                    <tr key={p.id}>
                      <td>
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-7 h-7 bg-gray-100 rounded-md flex items-center justify-center flex-shrink-0">
                            <Package size={13} className="text-gray-400" />
                          </div>
                          <span className="text-[13px] font-medium text-gray-800 truncate max-w-[180px]">{p.nome}</span>
                        </div>
                      </td>
                      <td>
                        <span className="text-[11px] text-gray-400 font-mono">{p.codigoEan}</span>
                      </td>
                      <td className="hidden lg:table-cell">
                        <span className="text-[12px] text-gray-500 truncate max-w-[120px] block">{p.fabricante}</span>
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <span className={`text-[13px] font-bold ${
                            p.estoqueAtual === 0 ? "text-red-600" :
                            p.estoqueAtual <= p.estoqueMinimo ? "text-amber-600" :
                            "text-gray-800"
                          }`}>
                            {p.estoqueAtual}
                          </span>
                          <div className="w-16 h-1 bg-gray-100 rounded-full overflow-hidden hidden sm:block">
                            <div
                              className={`h-full rounded-full ${
                                p.estoqueAtual === 0 ? "bg-red-500" :
                                p.estoqueAtual <= p.estoqueMinimo ? "bg-amber-500" :
                                "bg-emerald-500"
                              }`}
                              style={{ width: `${estoquePct}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="hidden md:table-cell">
                        <span className="text-[12px] text-gray-400">{p.estoqueMinimo}</span>
                      </td>
                      <td className="hidden md:table-cell">
                        <span className="text-[12px] text-gray-400">{p.quantidadeReservada}</span>
                      </td>
                      <td>
                        <span className="text-[11px] text-gray-400 font-mono">{p.lote}</span>
                      </td>
                      <td className="hidden lg:table-cell">
                        <span className="text-[12px] text-gray-500">
                          {new Date(p.validade).toLocaleDateString("pt-BR")}
                        </span>
                      </td>
                      <td>
                        <span className="text-[13px] font-semibold text-gray-800">R$ {p.preco.toFixed(2)}</span>
                      </td>
                      <td>
                        {p.status === "normal" && <span className="chip chip-default text-[10px]"><span className="status-dot status-dot-green" /> Normal</span>}
                        {p.status === "baixo" && <span className="chip chip-warning text-[10px]"><span className="status-dot status-dot-amber" /> Baixo</span>}
                        {p.status === "critico" && <span className="chip chip-danger text-[10px]"><span className="status-dot status-dot-red" /> Crítico</span>}
                        {p.status === "sem_estoque" && <span className="chip chip-danger text-[10px]"><span className="status-dot status-dot-red" /> Sem Estoque</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
