"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { Search, Users, Phone, Mail, ShoppingCart, TrendingUp, X, Package } from "lucide-react";
import { clientes } from "@/lib/data";
import { Cliente } from "@/lib/types";

export default function ClientesPage() {
  const [search, setSearch] = useState("");
  const [clienteDetalhe, setClienteDetalhe] = useState<Cliente | null>(null);

  const filtrados = clientes.filter(
    (c) => c.nome.toLowerCase().includes(search.toLowerCase()) || c.cpf.includes(search)
  );

  return (
    <>
      <Header titulo="Clientes" subtitulo={`${clientes.length} clientes cadastrados`} />

      <div className="flex-1 p-4 md:p-6 space-y-4">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Buscar por nome ou CPF..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-field pl-9" />
        </div>

        <div className="surface-elevated overflow-hidden">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Telefone</th>
                  <th className="hidden md:table-cell">Compras</th>
                  <th className="hidden md:table-cell">Total Gasto</th>
                  <th>Ticket Médio</th>
                  <th>Última Compra</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtrados.map((c) => (
                  <tr key={c.id} className="cursor-pointer" onClick={() => setClienteDetalhe(c)}>
                    <td>
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-[11px] font-bold text-primary-700">{c.nome.split(" ").map((n) => n[0]).slice(0, 2).join("")}</span>
                        </div>
                        <div>
                          <p className="text-[13px] font-medium text-gray-800">{c.nome}</p>
                          <p className="text-[10px] text-gray-400">{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td><span className="text-[12px] text-gray-500">{c.telefone}</span></td>
                    <td className="hidden md:table-cell"><span className="text-[13px] font-semibold text-gray-800">{c.numeroCompras}</span></td>
                    <td className="hidden md:table-cell"><span className="text-[13px] font-semibold text-gray-800">R$ {c.totalGasto.toFixed(0)}</span></td>
                    <td><span className="text-[13px] text-gray-700">R$ {c.ticketMedio.toFixed(2)}</span></td>
                    <td><span className="text-[12px] text-gray-500">{new Date(c.ultimaCompra).toLocaleDateString("pt-BR")}</span></td>
                    <td>
                      {c.status === "ativo" && <span className="chip text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200"><span className="status-dot status-dot-green" /> Ativo</span>}
                      {c.status === "inativo" && <span className="chip chip-default text-[10px]"><span className="status-dot status-dot-gray" /> Inativo</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {clienteDetalhe && (
        <>
          <div className="drawer-overlay" onClick={() => setClienteDetalhe(null)} />
          <div className="drawer">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="text-[15px] font-semibold text-gray-900">Detalhes do Cliente</h3>
              <button onClick={() => setClienteDetalhe(null)} className="p-1.5 hover:bg-gray-100 rounded-lg"><X size={18} className="text-gray-500" /></button>
            </div>
            <div className="p-6 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-[16px] font-bold text-primary-700">{clienteDetalhe.nome.split(" ").map((n) => n[0]).slice(0, 2).join("")}</span>
                </div>
                <div>
                  <h4 className="text-[16px] font-bold text-gray-900">{clienteDetalhe.nome}</h4>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-[11px] text-gray-400"><Phone size={11} /> {clienteDetalhe.telefone}</span>
                    <span className="flex items-center gap-1 text-[11px] text-gray-400"><Mail size={11} /> {clienteDetalhe.email}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Compras", value: clienteDetalhe.numeroCompras.toString(), icon: <ShoppingCart size={13} /> },
                  { label: "Total Gasto", value: `R$ ${clienteDetalhe.totalGasto.toFixed(2)}`, icon: <TrendingUp size={13} /> },
                  { label: "Ticket Médio", value: `R$ ${clienteDetalhe.ticketMedio.toFixed(2)}`, icon: <TrendingUp size={13} /> },
                  { label: "Status", value: clienteDetalhe.status === "ativo" ? "Ativo" : "Inativo", icon: <Users size={13} /> },
                ].map((s) => (
                  <div key={s.label} className="surface-sunken p-3 text-center">
                    <div className="flex items-center justify-center text-gray-400 mb-1">{s.icon}</div>
                    <p className="text-[14px] font-bold text-gray-800">{s.value}</p>
                    <p className="text-[10px] text-gray-400 uppercase">{s.label}</p>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-[12px] font-semibold text-gray-700 mb-3">Produtos Frequentes</p>
                <div className="flex flex-wrap gap-1.5">
                  {clienteDetalhe.produtosFrequentes.map((p) => (
                    <span key={p} className="chip chip-info text-[11px]">{p}</span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[12px] font-semibold text-gray-700 mb-3">Últimas Compras</p>
                {clienteDetalhe.compras.map((c, i) => (
                  <div key={i} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                    <div>
                      <p className="text-[12px] text-gray-700">{new Date(c.data).toLocaleDateString("pt-BR")}</p>
                      <p className="text-[10px] text-gray-400">{c.itens} itens</p>
                    </div>
                    <span className="text-[13px] font-semibold text-gray-800">R$ {c.valor.toFixed(2)}</span>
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
