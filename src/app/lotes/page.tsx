"use client";

import { useState, useMemo } from "react";
import Header from "@/components/Header";
import { CalendarClock, AlertTriangle, AlertCircle, Info, Package } from "lucide-react";
import { lotes } from "@/lib/data";

type FiltroValidade = "todos" | "vencidos" | "30" | "60" | "90";

export default function LotesPage() {
  const [filtro, setFiltro] = useState<FiltroValidade>("todos");

  const filtrados = useMemo(() => {
    return lotes
      .filter((l) => {
        if (filtro === "vencidos") return l.diasRestantes <= 0;
        if (filtro === "30") return l.diasRestantes > 0 && l.diasRestantes <= 30;
        if (filtro === "60") return l.diasRestantes > 30 && l.diasRestantes <= 60;
        if (filtro === "90") return l.diasRestantes > 60 && l.diasRestantes <= 90;
        return true;
      })
      .sort((a, b) => a.diasRestantes - b.diasRestantes);
  }, [filtro]);

  const vencidos = lotes.filter((l) => l.diasRestantes <= 0).length;
  const v30 = lotes.filter((l) => l.diasRestantes > 0 && l.diasRestantes <= 30).length;
  const v60 = lotes.filter((l) => l.diasRestantes > 30 && l.diasRestantes <= 60).length;
  const v90 = lotes.filter((l) => l.diasRestantes > 60 && l.diasRestantes <= 90).length;

  const getStatusConfig = (dias: number) => {
    if (dias <= 0) return { color: "bg-red-500", text: "text-red-700", bg: "bg-red-50", barColor: "bg-red-500", label: "Vencido" };
    if (dias <= 30) return { color: "bg-red-400", text: "text-red-600", bg: "bg-red-50", barColor: "bg-red-400", label: `${dias}d` };
    if (dias <= 60) return { color: "bg-amber-400", text: "text-amber-600", bg: "bg-amber-50", barColor: "bg-amber-400", label: `${dias}d` };
    if (dias <= 90) return { color: "bg-blue-400", text: "text-blue-600", bg: "bg-blue-50", barColor: "bg-blue-400", label: `${dias}d` };
    return { color: "bg-emerald-400", text: "text-emerald-600", bg: "bg-emerald-50", barColor: "bg-emerald-400", label: `${dias}d` };
  };

  // Group by month for timeline
  const grouped = useMemo(() => {
    const groups: Record<string, typeof filtrados> = {};
    filtrados.forEach((l) => {
      const d = new Date(l.validade);
      const key = d.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
      if (!groups[key]) groups[key] = [];
      groups[key].push(l);
    });
    return groups;
  }, [filtrados]);

  return (
    <>
      <Header titulo="Lotes & Validades" subtitulo="Painel de validades e controle de vida útil" />

      <div className="flex-1 p-4 md:p-6 space-y-5">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Vencidos", val: vencidos, cfg: getStatusConfig(0), icon: <AlertTriangle size={15} /> },
            { label: "< 30 dias", val: v30, cfg: getStatusConfig(15), icon: <AlertCircle size={15} /> },
            { label: "30–60 dias", val: v60, cfg: getStatusConfig(45), icon: <Info size={15} /> },
            { label: "60–90 dias", val: v90, cfg: getStatusConfig(75), icon: <CalendarClock size={15} /> },
          ].map((s) => (
            <button
              key={s.label}
              onClick={() => {
                if (s.label === "Vencidos") setFiltro("vencidos");
                else if (s.label === "< 30 dias") setFiltro("30");
                else if (s.label === "30–60 dias") setFiltro("60");
                else if (s.label === "60–90 dias") setFiltro("90");
              }}
              className={`surface-elevated p-4 text-left hover:shadow-md transition-all border-l-[3px] ${
                filtro === (s.label === "Vencidos" ? "vencidos" : s.label === "< 30 dias" ? "30" : s.label === "30–60 dias" ? "60" : "90")
                  ? "border-l-primary-500"
                  : `border-l-${s.cfg.color.replace("bg-", "")}`
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-7 h-7 rounded-md flex items-center justify-center ${s.cfg.bg} ${s.cfg.text}`}>
                  {s.icon}
                </div>
              </div>
              <p className="text-[22px] font-bold text-gray-900 leading-none">{s.val}</p>
              <p className="text-[11px] text-gray-400 mt-1">{s.label}</p>
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2">
          {([
            { id: "todos" as FiltroValidade, label: "Todos" },
            { id: "vencidos" as FiltroValidade, label: "Vencidos" },
            { id: "30" as FiltroValidade, label: "Até 30 dias" },
            { id: "60" as FiltroValidade, label: "Até 60 dias" },
            { id: "90" as FiltroValidade, label: "Até 90 dias" },
          ]).map((f) => (
            <button
              key={f.id}
              onClick={() => setFiltro(f.id)}
              className={`chip ${filtro === f.id ? "chip-active" : "chip-default"}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div className="space-y-6">
          {Object.entries(grouped).map(([mes, items]) => (
            <div key={mes}>
              {/* Month Header */}
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider">{mes}</span>
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-[10px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{items.length}</span>
              </div>

              {/* Timeline Items */}
              <div className="space-y-2 ml-4 border-l-2 border-gray-100 pl-6">
                {items.map((lote) => {
                  const cfg = getStatusConfig(lote.diasRestantes);
                  const maxDias = 365;
                  const pct = Math.min(100, Math.max(0, (lote.diasRestantes / maxDias) * 100));

                  return (
                    <div key={lote.id} className="relative">
                      {/* Timeline dot */}
                      <div className={`absolute -left-[31px] top-3.5 w-3 h-3 rounded-full border-2 border-white ${cfg.color}`} />

                      <div className="surface-elevated p-4 hover:shadow-md transition-all">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3 min-w-0">
                            <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${cfg.bg}`}>
                              <Package size={16} className={cfg.text} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-[13px] font-semibold text-gray-800 truncate">{lote.produto}</p>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-[11px] text-gray-400 font-mono">{lote.lote}</span>
                                <span className="text-[11px] text-gray-300">·</span>
                                <span className="text-[11px] text-gray-400">{lote.quantidade} un.</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 flex-shrink-0">
                            <div className="text-right">
                              <p className="text-[11px] text-gray-400">Validade</p>
                              <p className="text-[12px] font-medium text-gray-700">
                                {new Date(lote.validade).toLocaleDateString("pt-BR")}
                              </p>
                            </div>

                            <div className="w-28">
                              <div className="flex items-center justify-between mb-1">
                                <span className={`text-[11px] font-bold ${cfg.text}`}>
                                  {lote.diasRestantes <= 0 ? "Vencido" : `${lote.diasRestantes}d`}
                                </span>
                              </div>
                              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${cfg.barColor} transition-all`}
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
