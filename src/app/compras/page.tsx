"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { Search, Plus, Eye, X, Handshake } from "lucide-react";
import { compras } from "@/lib/data";
import { Compra } from "@/lib/types";

export default function ComprasPage() {
  const [search, setSearch] = useState("");
  const [compraDetalhe, setCompraDetalhe] = useState<Compra | null>(null);

  const filtradas = compras.filter(
    (c) => c.numero.toLowerCase().includes(search.toLowerCase()) || c.fornecedor.toLowerCase().includes(search.toLowerCase())
  );

  const getStatus = (s: string) => {
    switch (s) {
      case "rascunho": return <span className="chip chip-default text-[10px]">Rascunho</span>;
      case "enviado": return <span className="chip chip-info text-[10px]">Enviado</span>;
      case "confirmado": return <span className="chip text-[10px] bg-purple-50 text-purple-700 border border-purple-200">Confirmado</span>;
      case "recebido": return <span className="chip text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200">Recebido</span>;
      case "cancelado": return <span className="chip chip-danger text-[10px]">Cancelado</span>;
      default: return null;
    }
  };

  return (
    <>
      <Header titulo="Compras & Entradas" subtitulo="Gestão de pedidos" />
      <div className="flex-1 p-4 md:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Buscar por número ou fornecedor..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-field pl-9" />
          </div>
          <button className="btn-primary"><Plus size={15} /> Novo Pedido</button>
        </div>
        <div className="surface-elevated overflow-hidden">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Número</th>
                  <th>Fornecedor</th>
                  <th className="hidden md:table-cell">Data</th>
                  <th>Itens</th>
                  <th>Valor</th>
                  <th className="hidden md:table-cell">Previsão</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filtradas.map((c) => (
                  <tr key={c.id}>
                    <td><span className="text-[13px] font-semibold text-gray-800 font-mono">{c.numero}</span></td>
                    <td><span className="text-[13px] text-gray-700">{c.fornecedor}</span></td>
                    <td className="hidden md:table-cell"><span className="text-[12px] text-gray-500">{new Date(c.data).toLocaleDateString("pt-BR")}</span></td>
                    <td><span className="text-[13px] text-gray-600">{c.itens}</span></td>
                    <td><span className="text-[13px] font-semibold text-gray-800">R$ {c.valor.toFixed(2)}</span></td>
                    <td className="hidden md:table-cell"><span className="text-[12px] text-gray-500">{new Date(c.previsao).toLocaleDateString("pt-BR")}</span></td>
                    <td>{getStatus(c.status)}</td>
                    <td><button onClick={() => setCompraDetalhe(c)} className="p-1.5 hover:bg-gray-100 rounded-md"><Eye size={13} className="text-gray-400" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {compraDetalhe && (
        <>
          <div className="drawer-overlay" onClick={() => setCompraDetalhe(null)} />
          <div className="drawer">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="text-[15px] font-semibold text-gray-900">Pedido {compraDetalhe.numero}</h3>
              <button onClick={() => setCompraDetalhe(null)} className="p-1.5 hover:bg-gray-100 rounded-lg"><X size={18} className="text-gray-500" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center"><Handshake size={20} className="text-primary-500" /></div>
                <div>
                  <p className="text-[15px] font-bold text-gray-900">{compraDetalhe.numero}</p>
                  <p className="text-[12px] text-gray-400">{compraDetalhe.fornecedor}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ["Data", new Date(compraDetalhe.data).toLocaleDateString("pt-BR")],
                  ["Itens", `${compraDetalhe.itens} produtos`],
                  ["Valor", `R$ ${compraDetalhe.valor.toFixed(2)}`],
                  ["Previsão", new Date(compraDetalhe.previsao).toLocaleDateString("pt-BR")],
                ].map(([l, v]) => (
                  <div key={l} className="surface-sunken p-3">
                    <p className="text-[10px] text-gray-400 uppercase">{l}</p>
                    <p className="text-[13px] font-medium text-gray-800">{v}</p>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <p className="text-[10px] text-gray-400 uppercase mb-1">Status</p>
                {getStatus(compraDetalhe.status)}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
