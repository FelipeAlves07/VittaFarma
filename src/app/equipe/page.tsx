"use client";

import Header from "@/components/Header";
import { Phone, Mail, Clock } from "lucide-react";
import { funcionarios } from "@/lib/data";

export default function EquipePage() {
  const cargoCores: Record<string, string> = {
    Gerente: "bg-purple-100 text-purple-700",
    Farmacêutico: "bg-primary-100 text-primary-700",
    Farmacêutica: "bg-primary-100 text-primary-700",
    "Operador de Caixa": "bg-blue-100 text-blue-700",
    Atendente: "bg-amber-100 text-amber-700",
    Estoquista: "bg-emerald-100 text-emerald-700",
  };

  return (
    <>
      <Header titulo="Equipe" subtitulo={`${funcionarios.length} funcionários`} />
      <div className="flex-1 p-4 md:p-6">
        <div className="surface-elevated overflow-hidden">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Funcionário</th>
                  <th>Cargo</th>
                  <th>Turno</th>
                  <th className="hidden md:table-cell">Telefone</th>
                  <th className="hidden md:table-cell">E-mail</th>
                  <th>Vendas Hoje</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {funcionarios.map((f) => (
                  <tr key={f.id}>
                    <td>
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-[11px] font-bold text-primary-700">{f.nome.split(" ").map((n) => n[0]).slice(0, 2).join("")}</span>
                        </div>
                        <span className="text-[13px] font-medium text-gray-800">{f.nome}</span>
                      </div>
                    </td>
                    <td><span className={`chip text-[10px] ${cargoCores[f.cargo] || "bg-gray-100 text-gray-600"}`}>{f.cargo}</span></td>
                    <td><span className="text-[12px] text-gray-500">{f.turno}</span></td>
                    <td className="hidden md:table-cell"><span className="text-[12px] text-gray-500">{f.telefone}</span></td>
                    <td className="hidden md:table-cell"><span className="text-[12px] text-gray-500 truncate max-w-[150px] block">{f.email}</span></td>
                    <td><span className="text-[13px] font-semibold text-gray-800">{f.vendasHoje}</span></td>
                    <td>
                      <div className="flex items-center gap-1.5">
                        <span className={`status-dot ${f.status === "ativo" ? "status-dot-green" : f.status === "ferias" ? "status-dot-amber" : "status-dot-gray"}`} />
                        <span className="text-[12px] text-gray-600 capitalize">{f.status}</span>
                      </div>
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
