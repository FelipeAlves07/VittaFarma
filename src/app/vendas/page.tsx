"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { Search, Eye, Receipt, X, Package } from "lucide-react";
import { vendas } from "@/lib/data";
import { Venda } from "@/lib/types";

export default function VendasPage() {
  const [search, setSearch] = useState("");
  const [vendaDetalhe, setVendaDetalhe] = useState<Venda | null>(null);

  const filtradas = vendas.filter(
    (v) => v.numero.toLowerCase().includes(search.toLowerCase()) || v.cliente.toLowerCase().includes(search.toLowerCase())
  );

  const getPagamento = (p: string) => {
    switch (p) {
      case "pix": return <span className="chip chip-info text-[10px]">PIX</span>;
      case "debito": return <span className="chip text-[10px] bg-blue-50 text-blue-700 border border-blue-200">Débito</span>;
      case "credito": return <span className="chip text-[10px] bg-purple-50 text-purple-700 border border-purple-200">Crédito</span>;
      case "dinheiro": return <span className="chip text-[10px] bg-amber-50 text-amber-700 border border-amber-200">Dinheiro</span>;
      default: return null;
    }
  };

  return (
    <>
      <Header titulo="Histórico de Vendas" subtitulo={`${vendas.length} vendas registradas`} />

      <div className="flex-1 p-4 md:p-6 space-y-4">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Buscar por número ou cliente..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-field pl-9" />
        </div>

        <div className="surface-elevated overflow-hidden">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Número</th>
                  <th className="hidden md:table-cell">Data/Hora</th>
                  <th>Cliente</th>
                  <th className="hidden md:table-cell">Operador</th>
                  <th>Itens</th>
                  <th>Pagamento</th>
                  <th>Valor</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filtradas.map((v) => (
                  <tr key={v.id}>
                    <td><span className="text-[13px] font-semibold text-gray-800 font-mono">{v.numero}</span></td>
                    <td className="hidden md:table-cell">
                      <span className="text-[12px] text-gray-500">{new Date(v.data).toLocaleDateString("pt-BR")} {v.hora}</span>
                    </td>
                    <td><span className="text-[13px] text-gray-700">{v.cliente || "Consumidor Final"}</span></td>
                    <td className="hidden md:table-cell"><span className="text-[12px] text-gray-500">{v.operador}</span></td>
                    <td><span className="text-[13px] text-gray-600">{v.itens}</span></td>
                    <td>{getPagamento(v.pagamento)}</td>
                    <td><span className="text-[13px] font-semibold text-gray-800">R$ {v.valor.toFixed(2)}</span></td>
                    <td>
                      {v.status === "concluida" && <span className="chip text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200">Concluída</span>}
                      {v.status === "cancelada" && <span className="chip chip-danger text-[10px]">Cancelada</span>}
                    </td>
                    <td>
                      <button onClick={() => setVendaDetalhe(v)} className="p-1.5 hover:bg-gray-100 rounded-md"><Eye size={13} className="text-gray-400" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {vendaDetalhe && (
        <>
          <div className="drawer-overlay" onClick={() => setVendaDetalhe(null)} />
          <div className="drawer">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="text-[15px] font-semibold text-gray-900">Venda {vendaDetalhe.numero}</h3>
              <button onClick={() => setVendaDetalhe(null)} className="p-1.5 hover:bg-gray-100 rounded-lg"><X size={18} className="text-gray-500" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  ["Data", `${new Date(vendaDetalhe.data).toLocaleDateString("pt-BR")} ${vendaDetalhe.hora}`],
                  ["Cliente", vendaDetalhe.cliente || "Consumidor Final"],
                  ["Operador", vendaDetalhe.operador],
                  ["Pagamento", vendaDetalhe.pagamento],
                ].map(([l, v]) => (
                  <div key={l} className="surface-sunken p-3">
                    <p className="text-[10px] text-gray-400 uppercase">{l}</p>
                    <p className="text-[13px] font-medium text-gray-800">{v}</p>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-[12px] font-semibold text-gray-700 mb-3">Produtos</p>
                {vendaDetalhe.produtos.map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 bg-gray-100 rounded-md flex items-center justify-center"><Package size={12} className="text-gray-400" /></div>
                      <div>
                        <p className="text-[12px] font-medium text-gray-700">{item.produto}</p>
                        <p className="text-[11px] text-gray-400">{item.quantidade}x R$ {item.precoUnitario.toFixed(2)}</p>
                      </div>
                    </div>
                    <span className="text-[13px] font-semibold text-gray-800">R$ {item.subtotal.toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-gray-100 flex justify-between">
                <span className="text-[14px] font-semibold text-gray-600">Total</span>
                <span className="text-[20px] font-bold text-primary-700">R$ {vendaDetalhe.valor.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
