"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { Search, Plus, Package, Edit2, Trash2, Eye, X } from "lucide-react";
import { produtos } from "@/lib/data";
import { Produto } from "@/lib/types";

const categorias = ["Todos", "Medicamentos", "Higiene", "Dermocosméticos", "Vitaminas", "Cuidados Pessoais", "Infantil", "Primeiros Socorros"];

export default function ProdutosPage() {
  const [search, setSearch] = useState("");
  const [filtroCategoria, setFiltroCategoria] = useState("Todos");
  const [produtoDetalhe, setProdutoDetalhe] = useState<Produto | null>(null);

  const filtrados = produtos.filter((p) => {
    const matchSearch = p.nome.toLowerCase().includes(search.toLowerCase()) || p.codigoEan.includes(search);
    const matchCategoria = filtroCategoria === "Todos" || p.categoria === filtroCategoria;
    return matchSearch && matchCategoria;
  });

  return (
    <>
      <Header titulo="Produtos & Medicamentos" subtitulo={`${produtos.length} produtos cadastrados`} />

      <div className="flex-1 p-4 md:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por nome ou código de barras..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-9"
            />
          </div>
          <button className="btn-primary">
            <Plus size={15} />
            Novo Produto
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {categorias.map((cat) => (
            <button
              key={cat}
              onClick={() => setFiltroCategoria(cat)}
              className={`chip ${filtroCategoria === cat ? "chip-active" : "chip-default"}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="surface-elevated overflow-hidden">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Produto</th>
                  <th>Categoria</th>
                  <th className="hidden lg:table-cell">EAN</th>
                  <th>Preço</th>
                  <th>Estoque</th>
                  <th className="hidden md:table-cell">Lote</th>
                  <th className="hidden lg:table-cell">Validade</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filtrados.map((p) => (
                  <tr key={p.id} className="cursor-pointer" onClick={() => setProdutoDetalhe(p)}>
                    <td>
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 bg-primary-50 rounded-md flex items-center justify-center flex-shrink-0">
                          <Package size={13} className="text-primary-500" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[13px] font-medium text-gray-800 truncate max-w-[180px]">{p.nome}</p>
                          <p className="text-[10px] text-gray-400">{p.fabricante}</p>
                        </div>
                      </div>
                    </td>
                    <td><span className="text-[12px] text-gray-500">{p.categoria}</span></td>
                    <td className="hidden lg:table-cell"><span className="text-[11px] text-gray-400 font-mono">{p.codigoEan}</span></td>
                    <td><span className="text-[13px] font-semibold text-gray-800">R$ {p.preco.toFixed(2)}</span></td>
                    <td><span className={`text-[13px] font-bold ${p.estoqueAtual === 0 ? "text-red-600" : p.estoqueAtual <= p.estoqueMinimo ? "text-amber-600" : "text-gray-800"}`}>{p.estoqueAtual}</span></td>
                    <td className="hidden md:table-cell"><span className="text-[11px] text-gray-400 font-mono">{p.lote}</span></td>
                    <td className="hidden lg:table-cell"><span className="text-[12px] text-gray-500">{new Date(p.validade).toLocaleDateString("pt-BR")}</span></td>
                    <td>
                      {p.status === "normal" && <span className="chip chip-default text-[10px]"><span className="status-dot status-dot-green" /> Normal</span>}
                      {p.status === "baixo" && <span className="chip chip-warning text-[10px]"><span className="status-dot status-dot-amber" /> Baixo</span>}
                      {p.status === "critico" && <span className="chip chip-danger text-[10px]"><span className="status-dot status-dot-red" /> Crítico</span>}
                      {p.status === "sem_estoque" && <span className="chip chip-danger text-[10px]"><span className="status-dot status-dot-red" /> Sem Estoque</span>}
                    </td>
                    <td>
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 hover:bg-gray-100 rounded-md"><Eye size={13} className="text-gray-400" /></button>
                        <button className="p-1.5 hover:bg-gray-100 rounded-md"><Edit2 size={13} className="text-gray-400" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Drawer */}
      {produtoDetalhe && (
        <>
          <div className="drawer-overlay" onClick={() => setProdutoDetalhe(null)} />
          <div className="drawer">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="text-[15px] font-semibold text-gray-900">Detalhes do Produto</h3>
              <button onClick={() => setProdutoDetalhe(null)} className="p-1.5 hover:bg-gray-100 rounded-lg"><X size={18} className="text-gray-500" /></button>
            </div>
            <div className="p-6 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center"><Package size={26} className="text-primary-400" /></div>
                <div>
                  <h4 className="text-[16px] font-bold text-gray-900">{produtoDetalhe.nome}</h4>
                  <p className="text-[12px] text-gray-400">{produtoDetalhe.fabricante}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ["Categoria", produtoDetalhe.categoria],
                  ["EAN", produtoDetalhe.codigoEan],
                  ["Preço", `R$ ${produtoDetalhe.preco.toFixed(2)}`],
                  ["Estoque", `${produtoDetalhe.estoqueAtual} un.`],
                  ["Mínimo", `${produtoDetalhe.estoqueMinimo} un.`],
                  ["Reservado", `${produtoDetalhe.quantidadeReservada} un.`],
                  ["Lote", produtoDetalhe.lote],
                  ["Validade", new Date(produtoDetalhe.validade).toLocaleDateString("pt-BR")],
                  ["Fornecedor", produtoDetalhe.fornecedor],
                  ["Última Entrada", new Date(produtoDetalhe.ultimaEntrada).toLocaleDateString("pt-BR")],
                ].map(([label, value]) => (
                  <div key={label} className="surface-sunken p-3">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">{label}</p>
                    <p className="text-[13px] font-medium text-gray-800 mt-0.5">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
