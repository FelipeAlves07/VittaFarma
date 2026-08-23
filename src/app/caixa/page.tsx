"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { ArrowDownRight, ArrowUpRight, Minus, Plus, Lock, Unlock, Wallet } from "lucide-react";
import { caixas } from "@/lib/data";

export default function CaixaPage() {
  const [caixaState] = useState(caixas);

  return (
    <>
      <Header titulo="Controle de Caixa" subtitulo="Gestão de caixas" />
      <div className="flex-1 p-4 md:p-6 space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {caixaState.map((caixa) => (
            <div key={caixa.id} className="surface-elevated overflow-hidden">
              <div className={`px-5 py-3.5 flex items-center justify-between ${caixa.status === "aberto" ? "bg-primary-600" : "bg-gray-700"}`}>
                <div className="flex items-center gap-2.5">
                  <Wallet size={17} className="text-white" />
                  <div>
                    <h3 className="text-[14px] font-semibold text-white">{caixa.numero}</h3>
                    <p className="text-[11px] text-white/60">{caixa.operador}</p>
                  </div>
                </div>
                <span className="flex items-center gap-1 text-[11px] font-medium text-white/80">
                  {caixa.status === "aberto" ? <><Unlock size={12} /> Aberto</> : <><Lock size={12} /> Fechado</>}
                </span>
              </div>
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { label: "Vendas", value: `R$ ${caixa.vendas.toFixed(2)}`, color: "text-emerald-600" },
                    { label: "Sangrias", value: `R$ ${caixa.sangrias.toFixed(2)}`, color: "text-red-500" },
                    { label: "Suprimentos", value: `R$ ${caixa.suprimentos.toFixed(2)}`, color: "text-blue-600" },
                  ].map((s) => (
                    <div key={s.label} className="surface-sunken p-2.5 text-center">
                      <p className="text-[14px] font-bold text-gray-800">{s.value}</p>
                      <p className="text-[10px] text-gray-400">{s.label}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between p-3 bg-primary-50 rounded-lg">
                  <span className="text-[12px] font-medium text-primary-700">Saldo Esperado</span>
                  <span className="text-[16px] font-bold text-primary-700">R$ {caixa.saldoEsperado.toFixed(2)}</span>
                </div>
                <div className="max-h-40 overflow-y-auto space-y-1">
                  {caixa.movimentacoes.map((mov, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                      <div className="flex items-center gap-2">
                        <div className={`w-6 h-6 rounded flex items-center justify-center ${mov.tipo === "venda" ? "bg-emerald-50" : mov.tipo === "sangria" ? "bg-red-50" : "bg-blue-50"}`}>
                          {mov.tipo === "venda" ? <ArrowUpRight size={12} className="text-emerald-600" /> :
                           mov.tipo === "sangria" ? <Minus size={12} className="text-red-500" /> :
                           <Plus size={12} className="text-blue-600" />}
                        </div>
                        <div>
                          <p className="text-[11px] text-gray-700 truncate max-w-[180px]">{mov.descricao}</p>
                          <p className="text-[10px] text-gray-400">{mov.hora}</p>
                        </div>
                      </div>
                      <span className={`text-[12px] font-semibold ${mov.valor >= 0 ? "text-emerald-600" : "text-red-500"}`}>
                        {mov.valor >= 0 ? "+" : ""}R$ {Math.abs(mov.valor).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2 pt-2 border-t border-gray-100">
                  {caixa.status === "aberto" ? (
                    <>
                      <button className="btn-ghost flex-1 justify-center text-[11px]"><ArrowDownRight size={13} /> Sangria</button>
                      <button className="btn-ghost flex-1 justify-center text-[11px]"><Plus size={13} /> Suprimento</button>
                      <button className="btn-primary flex-1 justify-center text-[11px]"><Lock size={13} /> Fechar</button>
                    </>
                  ) : (
                    <button className="btn-primary flex-1 justify-center text-[11px]"><Unlock size={13} /> Abrir Caixa</button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
