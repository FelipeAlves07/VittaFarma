"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { Save } from "lucide-react";

type Tab = "empresa" | "unidade" | "horarios" | "pdv" | "pagamentos" | "estoque" | "alertas" | "usuarios" | "aparencia";

const tabs: { id: Tab; label: string }[] = [
  { id: "empresa", label: "Empresa" },
  { id: "unidade", label: "Unidade" },
  { id: "horarios", label: "Horários" },
  { id: "pdv", label: "PDV" },
  { id: "pagamentos", label: "Pagamentos" },
  { id: "estoque", label: "Estoque" },
  { id: "alertas", label: "Alertas" },
  { id: "usuarios", label: "Usuários" },
  { id: "aparencia", label: "Aparência" },
];

export default function ConfiguracoesPage() {
  const [activeTab, setActiveTab] = useState<Tab>("empresa");

  return (
    <>
      <Header titulo="Configurações" subtitulo="Personalize o sistema" />
      <div className="flex-1 p-4 md:p-6">
        <div className="flex flex-col lg:flex-row gap-5">
          <div className="lg:w-48 flex-shrink-0">
            <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 rounded-lg text-[12px] font-medium transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? "bg-primary-50 text-primary-700"
                      : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 surface-elevated p-6">
            {activeTab === "empresa" && (
              <div className="space-y-4">
                <h3 className="text-[15px] font-semibold text-gray-800">Dados da Empresa</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    { l: "Razão Social", v: "VittaFarma Farmácia e Drogaria LTDA" },
                    { l: "Nome Fantasia", v: "VittaFarma" },
                    { l: "CNPJ", v: "12.345.678/0001-90" },
                    { l: "Telefone", v: "(11) 3456-7890" },
                    { l: "E-mail", v: "contato@vittafarma.com.br" },
                    { l: "Responsável", v: "Patrícia Duarte de Souza" },
                  ].map((c) => (
                    <div key={c.l}>
                      <label className="block text-[11px] text-gray-400 uppercase tracking-wider mb-1">{c.l}</label>
                      <input type="text" defaultValue={c.v} className="input-field" />
                    </div>
                  ))}
                </div>
                <button className="btn-primary"><Save size={14} /> Salvar</button>
              </div>
            )}

            {activeTab === "unidade" && (
              <div className="space-y-4">
                <h3 className="text-[15px] font-semibold text-gray-800">Dados da Unidade</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    { l: "Unidade", v: "VittaFarma - Matriz" },
                    { l: "Endereço", v: "Rua das Flores, 1234" },
                    { l: "Bairro", v: "Centro" },
                    { l: "Cidade/UF", v: "São Paulo - SP" },
                    { l: "CEP", v: "01234-567" },
                    { l: "CRF", v: "CRF-SP 12345" },
                  ].map((c) => (
                    <div key={c.l}>
                      <label className="block text-[11px] text-gray-400 uppercase tracking-wider mb-1">{c.l}</label>
                      <input type="text" defaultValue={c.v} className="input-field" />
                    </div>
                  ))}
                </div>
                <button className="btn-primary"><Save size={14} /> Salvar</button>
              </div>
            )}

            {activeTab === "horarios" && (
              <div className="space-y-4">
                <h3 className="text-[15px] font-semibold text-gray-800">Horários</h3>
                <div className="space-y-2">
                  {[
                    { d: "Seg–Sex", a: "08:00", f: "21:00" },
                    { d: "Sábado", a: "08:00", f: "18:00" },
                    { d: "Domingo", fechado: true },
                  ].map((h) => (
                    <div key={h.d} className="flex items-center gap-3 p-3 surface-sunken">
                      <span className="text-[12px] font-medium text-gray-700 w-24">{h.d}</span>
                      {h.fechado ? <span className="chip chip-default text-[10px]">Fechado</span> : (
                        <div className="flex items-center gap-2">
                          <input type="time" defaultValue={h.a} className="input-field w-24 py-1.5 text-[12px]" />
                          <span className="text-gray-400 text-[12px]">até</span>
                          <input type="time" defaultValue={h.f} className="input-field w-24 py-1.5 text-[12px]" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <button className="btn-primary"><Save size={14} /> Salvar</button>
              </div>
            )}

            {activeTab === "pdv" && (
              <div className="space-y-4">
                <h3 className="text-[15px] font-semibold text-gray-800">PDV</h3>
                <div className="space-y-3">
                  {[
                    { l: "Caixas", v: "2", t: "number" },
                    { l: "Mensagem cupom", v: "Obrigado pela preferência! VittaFarma" },
                    { l: "Dias devolução", v: "7", t: "number" },
                    { l: "Desconto máximo (%)", v: "15", t: "number" },
                  ].map((c) => (
                    <div key={c.l}>
                      <label className="block text-[11px] text-gray-400 uppercase tracking-wider mb-1">{c.l}</label>
                      <input type={c.t || "text"} defaultValue={c.v} className="input-field" />
                    </div>
                  ))}
                </div>
                <button className="btn-primary"><Save size={14} /> Salvar</button>
              </div>
            )}

            {activeTab === "pagamentos" && (
              <div className="space-y-4">
                <h3 className="text-[15px] font-semibold text-gray-800">Formas de Pagamento</h3>
                <div className="space-y-2">
                  {["Dinheiro", "Cartão de Débito", "Cartão de Crédito", "PIX", "Boleto", "Cheque"].map((p, i) => (
                    <div key={p} className="flex items-center justify-between p-3 surface-sunken">
                      <span className="text-[12px] font-medium text-gray-700">{p}</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked={i < 4} className="sr-only peer" />
                        <div className="w-8 h-[18px] bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-[14px] after:w-[14px] after:transition-all peer-checked:bg-primary-600" />
                      </label>
                    </div>
                  ))}
                </div>
                <button className="btn-primary"><Save size={14} /> Salvar</button>
              </div>
            )}

            {activeTab === "estoque" && (
              <div className="space-y-4">
                <h3 className="text-[15px] font-semibold text-gray-800">Estoque</h3>
                <div className="space-y-3">
                  {[
                    { l: "Alerta estoque baixo (dias)", v: "30", t: "number" },
                    { l: "Alerta validade (dias)", v: "60", t: "number" },
                    { l: "Mínimo padrão", v: "10", t: "number" },
                  ].map((c) => (
                    <div key={c.l} className="flex items-center justify-between p-3 surface-sunken">
                      <label className="text-[12px] font-medium text-gray-700">{c.l}</label>
                      <input type="number" defaultValue={c.v} className="input-field w-20 py-1.5 text-[12px] text-right" />
                    </div>
                  ))}
                  {["Venda sem estoque", "Atualização automática preços"].map((l) => (
                    <div key={l} className="flex items-center justify-between p-3 surface-sunken">
                      <span className="text-[12px] font-medium text-gray-700">{l}</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-8 h-[18px] bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-[14px] after:w-[14px] after:transition-all peer-checked:bg-primary-600" />
                      </label>
                    </div>
                  ))}
                </div>
                <button className="btn-primary"><Save size={14} /> Salvar</button>
              </div>
            )}

            {activeTab === "alertas" && (
              <div className="space-y-4">
                <h3 className="text-[15px] font-semibold text-gray-800">Alertas</h3>
                <div className="space-y-2">
                  {["Estoque baixo", "Validade próxima", "Divergência", "Alta saída", "Notificação e-mail", "Som de alerta"].map((a, i) => (
                    <div key={a} className="flex items-center justify-between p-3 surface-sunken">
                      <span className="text-[12px] font-medium text-gray-700">{a}</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked={i < 4} className="sr-only peer" />
                        <div className="w-8 h-[18px] bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-[14px] after:w-[14px] after:transition-all peer-checked:bg-primary-600" />
                      </label>
                    </div>
                  ))}
                </div>
                <button className="btn-primary"><Save size={14} /> Salvar</button>
              </div>
            )}

            {activeTab === "usuarios" && (
              <div className="space-y-4">
                <h3 className="text-[15px] font-semibold text-gray-800">Usuários</h3>
                <div className="space-y-2">
                  {[
                    { n: "Patrícia Duarte", c: "Gerente", e: "patricia@vittafarma.com.br", admin: true },
                    { n: "Camila Rodrigues", c: "Farmacêutica", e: "camila@vittafarma.com.br" },
                    { n: "Thiago Almeida", c: "Farmacêutico", e: "thiago@vittafarma.com.br" },
                    { n: "Renata Santos", c: "Operadora de Caixa", e: "renata@vittafarma.com.br" },
                  ].map((u) => (
                    <div key={u.n} className="flex items-center justify-between p-3 surface-sunken">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                          <span className="text-[10px] font-bold text-primary-700">{u.n.split(" ").map((x) => x[0]).slice(0, 2).join("")}</span>
                        </div>
                        <div>
                          <p className="text-[12px] font-medium text-gray-800">{u.n}</p>
                          <p className="text-[10px] text-gray-400">{u.c}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {u.admin && <span className="chip chip-info text-[10px]">Admin</span>}
                        <button className="btn-ghost text-[11px] py-1 px-2">Editar</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "aparencia" && (
              <div className="space-y-4">
                <h3 className="text-[15px] font-semibold text-gray-800">Aparência</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[11px] text-gray-400 uppercase tracking-wider mb-2">Cor Principal</label>
                    <div className="flex gap-2">
                      {["#0d9488", "#2563eb", "#7c3aed", "#dc2626", "#d97706"].map((c) => (
                        <button key={c} className={`w-8 h-8 rounded-lg border-2 transition-all ${c === "#0d9488" ? "border-gray-800 scale-110" : "border-transparent hover:scale-105"}`} style={{ backgroundColor: c }} />
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] text-gray-400 uppercase tracking-wider mb-2">Modo</label>
                    <div className="flex gap-2">
                      <button className="chip chip-active">Claro</button>
                      <button className="chip chip-default">Escuro</button>
                    </div>
                  </div>
                </div>
                <button className="btn-primary"><Save size={14} /> Salvar</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
