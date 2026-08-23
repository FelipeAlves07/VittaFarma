"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { AlertTriangle, AlertCircle, Info, CheckCircle, Eye, ArrowRight, Shield } from "lucide-react";
import { alertas } from "@/lib/data";
import { NivelAlerta } from "@/lib/types";

export default function AlertasPage() {
  const [filtroNivel, setFiltroNivel] = useState<NivelAlerta | "todos">("todos");
  const [alertasState, setAlertasState] = useState(alertas);

  const filtrados = alertasState.filter((a) => filtroNivel === "todos" || a.nivel === filtroNivel);
  const urgentes = alertasState.filter((a) => a.nivel === "urgente" && !a.lido);
  const atencao = alertasState.filter((a) => a.nivel === "atencao" && !a.lido);
  const informativos = alertasState.filter((a) => a.nivel === "informativo" && !a.lido);

  const marcarLido = (id: string) => {
    setAlertasState((prev) => prev.map((a) => (a.id === id ? { ...a, lido: true } : a)));
  };

  const getNivelConfig = (nivel: NivelAlerta) => {
    switch (nivel) {
      case "urgente":
        return {
          icon: <AlertTriangle size={16} />,
          bg: "bg-red-50",
          border: "border-red-200",
          text: "text-red-700",
          dot: "status-dot-red",
          badge: "bg-red-100 text-red-700",
          label: "Urgente",
        };
      case "atencao":
        return {
          icon: <AlertCircle size={16} />,
          bg: "bg-amber-50",
          border: "border-amber-200",
          text: "text-amber-700",
          dot: "status-dot-amber",
          badge: "bg-amber-100 text-amber-700",
          label: "Atenção",
        };
      case "informativo":
        return {
          icon: <Info size={16} />,
          bg: "bg-blue-50",
          border: "border-blue-200",
          text: "text-blue-700",
          dot: "status-dot-blue",
          badge: "bg-blue-100 text-blue-700",
          label: "Informativo",
        };
    }
  };

  return (
    <>
      <Header titulo="Central de Alertas" subtitulo="Monitoramento em tempo real da operação" />

      <div className="flex-1 p-4 md:p-6 space-y-5">
        {/* Summary Strip */}
        <div className="flex flex-wrap gap-3">
          <div className="surface-elevated flex items-center gap-3 px-5 py-3.5">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse-dot" />
            <div>
              <p className="text-[20px] font-bold text-gray-900 leading-none">{urgentes.length}</p>
              <p className="text-[11px] text-gray-400 mt-0.5">Urgentes</p>
            </div>
          </div>
          <div className="surface-elevated flex items-center gap-3 px-5 py-3.5">
            <div className="w-2 h-2 bg-amber-500 rounded-full" />
            <div>
              <p className="text-[20px] font-bold text-gray-900 leading-none">{atencao.length}</p>
              <p className="text-[11px] text-gray-400 mt-0.5">Atenção</p>
            </div>
          </div>
          <div className="surface-elevated flex items-center gap-3 px-5 py-3.5">
            <div className="w-2 h-2 bg-blue-500 rounded-full" />
            <div>
              <p className="text-[20px] font-bold text-gray-900 leading-none">{informativos.length}</p>
              <p className="text-[11px] text-gray-400 mt-0.5">Informativos</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2">
          {(["todos", "urgente", "atencao", "informativo"] as const).map((nivel) => (
            <button
              key={nivel}
              onClick={() => setFiltroNivel(nivel)}
              className={`chip ${filtroNivel === nivel ? "chip-active" : "chip-default"}`}
            >
              {nivel === "todos" ? "Todos" : getNivelConfig(nivel).label}
            </button>
          ))}
        </div>

        {/* Alert List — Command Center Style */}
        <div className="space-y-3">
          {filtrados.map((alerta) => {
            const cfg = getNivelConfig(alerta.nivel);
            return (
              <div
                key={alerta.id}
                className={`surface-elevated overflow-hidden ${alerta.lido ? "opacity-50" : ""}`}
              >
                {/* Alert Header Bar */}
                <div className={`flex items-center gap-2 px-5 py-2 ${cfg.bg} border-b ${cfg.border}`}>
                  <span className={`status-dot ${cfg.dot} ${!alerta.lido ? "animate-pulse-dot" : ""}`} />
                  <span className={`text-[11px] font-semibold uppercase tracking-wider ${cfg.text}`}>
                    {cfg.label}
                  </span>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${cfg.badge}`}>
                    {alerta.tipo}
                  </span>
                  <div className="flex-1" />
                  {alerta.lido && (
                    <span className="flex items-center gap-1 text-[10px] text-gray-400">
                      <CheckCircle size={10} /> Lido
                    </span>
                  )}
                </div>

                {/* Alert Body */}
                <div className="px-5 py-4 flex items-start gap-4">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${cfg.bg} ${cfg.text}`}>
                    {cfg.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] text-gray-800 leading-relaxed font-medium">{alerta.mensagem}</p>
                    <p className="text-[11px] text-gray-400 mt-1.5">{alerta.data}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {!alerta.lido && (
                      <button
                        onClick={() => marcarLido(alerta.id)}
                        className="btn-ghost text-[11px] text-gray-500"
                      >
                        <Eye size={13} />
                        Dispensar
                      </button>
                    )}
                    <button className="btn-outline text-[11px]">
                      Ver detalhes
                      <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
