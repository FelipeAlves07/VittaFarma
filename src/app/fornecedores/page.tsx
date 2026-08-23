"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { Search, Phone, Mail, Building2 } from "lucide-react";
import { fornecedores } from "@/lib/data";

export default function FornecedoresPage() {
  const [search, setSearch] = useState("");
  const filtrados = fornecedores.filter(
    (f) => f.empresa.toLowerCase().includes(search.toLowerCase()) || f.representante.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Header titulo="Fornecedores" subtitulo={`${fornecedores.length} fornecedores`} />
      <div className="flex-1 p-4 md:p-6 space-y-4">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Buscar empresa ou representante..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-field pl-9" />
        </div>
        <div className="surface-elevated overflow-hidden">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Empresa</th>
                  <th>Representante</th>
                  <th className="hidden md:table-cell">Telefone</th>
                  <th className="hidden lg:table-cell">E-mail</th>
                  <th>Último Pedido</th>
                  <th>Total Comprado</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtrados.map((f) => (
                  <tr key={f.id}>
                    <td>
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0"><Building2 size={14} className="text-gray-500" /></div>
                        <span className="text-[13px] font-medium text-gray-800">{f.empresa}</span>
                      </div>
                    </td>
                    <td><span className="text-[12px] text-gray-600">{f.representante}</span></td>
                    <td className="hidden md:table-cell"><span className="text-[12px] text-gray-500">{f.telefone}</span></td>
                    <td className="hidden lg:table-cell"><span className="text-[12px] text-gray-500 truncate max-w-[160px] block">{f.email}</span></td>
                    <td><span className="text-[12px] text-gray-500">{new Date(f.ultimoPedido).toLocaleDateString("pt-BR")}</span></td>
                    <td><span className="text-[13px] font-semibold text-primary-700">R$ {f.valorComprado.toFixed(2)}</span></td>
                    <td>
                      {f.status === "ativo" && <span className="chip text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200"><span className="status-dot status-dot-green" /> Ativo</span>}
                      {f.status === "inativo" && <span className="chip chip-default text-[10px]"><span className="status-dot status-dot-gray" /> Inativo</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
