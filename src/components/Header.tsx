"use client";

import { useState } from "react";
import { Search, Bell, ChevronDown, MapPin, Heart } from "lucide-react";
import { alertas } from "@/lib/data";

export default function Header({ titulo, subtitulo }: { titulo: string; subtitulo?: string }) {
  const [showNotifs, setShowNotifs] = useState(false);
  const naoLidos = alertas.filter((a) => !a.lido).length;

  return (
    <header className="command-bar">
      {/* Brand - mobile only */}
      <div className="lg:hidden flex items-center gap-2 mr-2">
        <div className="w-7 h-7 bg-primary-600 rounded-md flex items-center justify-center">
          <Heart size={13} className="text-white" strokeWidth={2.5} />
        </div>
      </div>

      {/* Page Context */}
      <div className="flex flex-col min-w-0">
        <h1 className="text-[15px] font-semibold text-gray-900 tracking-tight leading-tight truncate">
          {titulo}
        </h1>
        {subtitulo && (
          <p className="text-[11px] text-gray-400 leading-tight truncate">{subtitulo}</p>
        )}
      </div>

      <div className="flex-1" />

      {/* Unit Selector */}
      <button className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[12px] text-gray-500 hover:bg-gray-50 transition-colors">
        <MapPin size={13} className="text-gray-400" />
        <span className="font-medium">Centro</span>
        <ChevronDown size={12} />
      </button>

      {/* Global Search */}
      <div className="hidden sm:flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-1.5 border border-gray-200 min-w-[200px]">
        <Search size={14} className="text-gray-400" />
        <input
          type="text"
          placeholder="Buscar..."
          className="bg-transparent border-none outline-none text-[12px] text-gray-700 placeholder:text-gray-400 w-full"
        />
        <kbd className="text-[10px] text-gray-400 bg-white border border-gray-200 rounded px-1 py-0.5 font-mono">⌘K</kbd>
      </div>

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => setShowNotifs(!showNotifs)}
          className="relative p-2 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <Bell size={17} className="text-gray-500" />
          {naoLidos > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              {naoLidos}
            </span>
          )}
        </button>

        {showNotifs && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setShowNotifs(false)} />
            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl border border-gray-200 shadow-xl z-50 overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-100">
                <span className="text-[13px] font-semibold text-gray-800">Notificações</span>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {alertas.filter((a) => !a.lido).slice(0, 4).map((a) => (
                  <div key={a.id} className="px-4 py-3 border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start gap-2.5">
                      <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${
                        a.nivel === "urgente" ? "bg-red-500" :
                        a.nivel === "atencao" ? "bg-amber-500" : "bg-blue-500"
                      }`} />
                      <div>
                        <p className="text-[12px] text-gray-600 leading-relaxed">{a.mensagem}</p>
                        <p className="text-[10px] text-gray-400 mt-1">{a.data}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Profile */}
      <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
        <div className="w-7 h-7 bg-primary-100 rounded-full flex items-center justify-center">
          <span className="text-[11px] font-bold text-primary-700">PD</span>
        </div>
        <div className="hidden md:block">
          <p className="text-[12px] font-medium text-gray-800 leading-tight">Patrícia</p>
          <p className="text-[10px] text-gray-400 leading-tight">Gerente</p>
        </div>
      </div>
    </header>
  );
}
