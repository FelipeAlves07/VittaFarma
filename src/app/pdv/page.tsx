"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Header from "@/components/Header";
import {
  Search,
  Plus,
  Minus,
  Trash2,
  X,
  Check,
  User,
  Package,
  QrCode,
  CreditCard,
  Banknote,
  Barcode,
} from "lucide-react";
import { produtos, clientes } from "@/lib/data";
import { Produto, CartItem, FormaPagamento } from "@/lib/types";

export default function PDVPage() {
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [desconto, setDesconto] = useState(0);
  const [clienteSelecionado, setClienteSelecionado] = useState("");
  const [pagamento, setPagamento] = useState<FormaPagamento>("pix");
  const [showPagamento, setShowPagamento] = useState(false);
  const [showSucesso, setShowSucesso] = useState(false);
  const [showClienteDrop, setShowClienteDrop] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "F2" || (e.key === "/" && !showSearch)) {
        e.preventDefault();
        setShowSearch(true);
        setTimeout(() => searchRef.current?.focus(), 50);
      }
      if (e.key === "Escape") {
        setShowSearch(false);
        setSearch("");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [showSearch]);

  const resultadosBusca = useMemo(() => {
    if (!search.trim()) return [];
    return produtos.filter(
      (p) =>
        p.estoqueAtual > 0 &&
        (p.nome.toLowerCase().includes(search.toLowerCase()) ||
          p.codigoEan.includes(search))
    ).slice(0, 8);
  }, [search]);

  const subtotal = cart.reduce((acc, i) => acc + i.produto.preco * i.quantidade, 0);
  const valorDesconto = subtotal * (desconto / 100);
  const total = subtotal - valorDesconto;

  const addToCart = (produto: Produto) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.produto.id === produto.id);
      if (ex) {
        return prev.map((i) =>
          i.produto.id === produto.id
            ? { ...i, quantidade: Math.min(i.quantidade + 1, produto.estoqueAtual) }
            : i
        );
      }
      return [...prev, { produto, quantidade: 1 }];
    });
    setSearch("");
    setShowSearch(false);
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.produto.id === id) {
            const q = i.quantidade + delta;
            return q <= 0 ? null : { ...i, quantidade: Math.min(q, i.produto.estoqueAtual) };
          }
          return i;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeItem = (id: string) => setCart((prev) => prev.filter((i) => i.produto.id !== id));

  const finalizar = () => {
    setShowPagamento(false);
    setShowSucesso(true);
    setTimeout(() => {
      setCart([]);
      setDesconto(0);
      setClienteSelecionado("");
      setPagamento("pix");
      setShowSucesso(false);
    }, 2200);
  };

  const clienteNome = clientes.find((c) => c.id === clienteSelecionado)?.nome || "";

  return (
    <>
      <Header titulo="Ponto de Venda" subtitulo="Nova venda" />

      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        {/* ── Main Area ── */}
        <div className="flex-1 flex flex-col p-4 md:p-6">
          {/* Search Trigger */}
          <button
            onClick={() => { setShowSearch(true); setTimeout(() => searchRef.current?.focus(), 50); }}
            className="w-full flex items-center gap-3 px-4 py-3.5 surface-elevated hover:border-gray-300 transition-colors cursor-text mb-5"
          >
            <Search size={18} className="text-gray-400" />
            <span className="text-[14px] text-gray-400 flex-1 text-left">Buscar medicamento, EAN ou produto...</span>
            <kbd className="text-[11px] text-gray-400 bg-gray-100 border border-gray-200 rounded px-1.5 py-0.5 font-mono">F2</kbd>
          </button>

          {/* Client Bar */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[11px] text-gray-400 uppercase tracking-wider font-medium">Cliente</span>
            <div className="relative">
              <button
                onClick={() => setShowClienteDrop(!showClienteDrop)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-[13px] text-gray-600 hover:bg-gray-50 border border-gray-200 transition-colors"
              >
                <User size={13} className="text-gray-400" />
                {clienteSelecionado ? clienteNome : "Consumidor final"}
                <span className="text-[10px] text-gray-400">Alterar</span>
              </button>
              {showClienteDrop && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowClienteDrop(false)} />
                  <div className="absolute left-0 top-full mt-1 w-64 bg-white rounded-xl border border-gray-200 shadow-xl z-50 max-h-56 overflow-y-auto">
                    <button
                      onClick={() => { setClienteSelecionado(""); setShowClienteDrop(false); }}
                      className="w-full px-4 py-2.5 text-left text-[12px] text-gray-500 hover:bg-gray-50 border-b border-gray-100"
                    >
                      Consumidor final
                    </button>
                    {clientes.filter((c) => c.status === "ativo").map((c) => (
                      <button
                        key={c.id}
                        onClick={() => { setClienteSelecionado(c.id); setShowClienteDrop(false); }}
                        className={`w-full px-4 py-2.5 text-left hover:bg-gray-50 border-b border-gray-50 ${clienteSelecionado === c.id ? "bg-primary-50" : ""}`}
                      >
                        <p className="text-[12px] font-medium text-gray-800">{c.nome}</p>
                        <p className="text-[11px] text-gray-400">{c.telefone}</p>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-20">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
                  <Package size={28} className="text-gray-300" />
                </div>
                <p className="text-[14px] text-gray-500 font-medium">Nenhum item na venda</p>
                <p className="text-[12px] text-gray-400 mt-1">Pressione F2 para buscar um produto</p>
              </div>
            ) : (
              <div className="space-y-1">
                {cart.map((item) => (
                  <div
                    key={item.produto.id}
                    className="flex items-center gap-4 px-4 py-3 rounded-lg hover:bg-white transition-colors group"
                  >
                    <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Package size={16} className="text-gray-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-medium text-gray-800 truncate">{item.produto.nome}</p>
                      <p className="text-[11px] text-gray-400">
                        {item.quantidade} × R$ {item.produto.preco.toFixed(2)}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button onClick={() => updateQty(item.produto.id, -1)} className="w-7 h-7 rounded-md border border-gray-200 flex items-center justify-center hover:bg-gray-50">
                        <Minus size={12} className="text-gray-500" />
                      </button>
                      <span className="w-7 text-center text-[13px] font-semibold text-gray-800">{item.quantidade}</span>
                      <button onClick={() => updateQty(item.produto.id, 1)} className="w-7 h-7 rounded-md border border-gray-200 flex items-center justify-center hover:bg-gray-50">
                        <Plus size={12} className="text-gray-500" />
                      </button>
                    </div>

                    <span className="text-[14px] font-semibold text-gray-900 w-20 text-right">
                      R$ {(item.produto.preco * item.quantidade).toFixed(2)}
                    </span>

                    <button
                      onClick={() => removeItem(item.produto.id)}
                      className="opacity-0 group-hover:opacity-100 p-1.5 rounded-md hover:bg-red-50 transition-all"
                    >
                      <Trash2 size={14} className="text-gray-400 hover:text-red-500" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ── Summary Panel ── */}
        <div className="w-full lg:w-[360px] border-t lg:border-t-0 lg:border-l border-gray-200 bg-white flex flex-col">
          <div className="p-5 flex-1 flex flex-col">
            {/* Venda Number */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-[11px] text-gray-400 uppercase tracking-wider">Venda</p>
                <p className="text-[15px] font-bold text-gray-900 font-mono">VF-2841</p>
              </div>
              {cart.length > 0 && (
                <button onClick={() => setCart([])} className="text-[11px] text-gray-400 hover:text-red-500 font-medium transition-colors">
                  Limpar
                </button>
              )}
            </div>

            {/* Summary Details */}
            <div className="space-y-2 mb-5">
              <div className="flex justify-between text-[13px]">
                <span className="text-gray-400">Itens</span>
                <span className="text-gray-600 font-medium">{cart.reduce((a, i) => a + i.quantidade, 0)}</span>
              </div>

              <div className="flex justify-between text-[13px]">
                <span className="text-gray-400">Subtotal</span>
                <span className="text-gray-700 font-medium">R$ {subtotal.toFixed(2)}</span>
              </div>

              {desconto > 0 && (
                <div className="flex justify-between text-[13px]">
                  <span className="text-red-500">Desconto</span>
                  <span className="text-red-500 font-medium">- R$ {valorDesconto.toFixed(2)}</span>
                </div>
              )}

              <div className="border-t border-gray-100 pt-3 mt-3">
                <div className="flex justify-between items-baseline">
                  <span className="text-[14px] text-gray-500 font-medium">Total</span>
                  <span className="text-[26px] font-bold text-gray-900 tracking-tight">R$ {total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Discount */}
            <div className="flex items-center gap-2 mb-5">
              <span className="text-[11px] text-gray-400">Desconto</span>
              <input
                type="number"
                placeholder="%"
                value={desconto || ""}
                onChange={(e) => setDesconto(Math.min(100, Math.max(0, Number(e.target.value))))}
                className="w-16 input-field py-1.5 text-[12px] text-center"
                min="0"
                max="100"
              />
              <span className="text-[11px] text-gray-400">%</span>
            </div>

            {/* Payment Buttons */}
            <div className="grid grid-cols-4 gap-2 mb-5">
              {([
                { id: "pix" as FormaPagamento, label: "PIX", icon: QrCode },
                { id: "debito" as FormaPagamento, label: "Débito", icon: CreditCard },
                { id: "credito" as FormaPagamento, label: "Crédito", icon: CreditCard },
                { id: "dinheiro" as FormaPagamento, label: "Dinheiro", icon: Banknote },
              ]).map((f) => (
                <button
                  key={f.id}
                  onClick={() => setPagamento(f.id)}
                  className={`flex flex-col items-center gap-1.5 py-2.5 rounded-lg border-2 transition-all ${
                    pagamento === f.id
                      ? "border-primary-500 bg-primary-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <f.icon size={16} className={pagamento === f.id ? "text-primary-600" : "text-gray-400"} />
                  <span className={`text-[10px] font-medium ${pagamento === f.id ? "text-primary-700" : "text-gray-500"}`}>
                    {f.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Finalize */}
            <button
              onClick={() => cart.length > 0 && setShowPagamento(true)}
              disabled={cart.length === 0}
              className="btn-primary-lg w-full justify-center disabled:opacity-30 disabled:cursor-not-allowed mt-auto"
            >
              Finalizar Venda
            </button>
          </div>
        </div>
      </div>

      {/* ── Search Overlay ── */}
      {showSearch && (
        <div className="command-palette-overlay" onClick={() => { setShowSearch(false); setSearch(""); }}>
          <div className="command-palette" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100">
              <Search size={18} className="text-gray-400" />
              <input
                ref={searchRef}
                type="text"
                placeholder="Buscar medicamento, EAN ou fabricante..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 bg-transparent outline-none text-[15px] text-gray-800 placeholder:text-gray-400"
              />
              <kbd className="text-[11px] text-gray-400 bg-gray-100 border border-gray-200 rounded px-1.5 py-0.5 font-mono">ESC</kbd>
            </div>
            <div className="max-h-[360px] overflow-y-auto">
              {resultadosBusca.length === 0 && search.trim() && (
                <div className="px-5 py-8 text-center">
                  <p className="text-[13px] text-gray-400">Nenhum resultado para &quot;{search}&quot;</p>
                </div>
              )}
              {resultadosBusca.map((p) => (
                <button
                  key={p.id}
                  onClick={() => addToCart(p)}
                  className="w-full flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition-colors text-left border-b border-gray-50"
                >
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Package size={18} className="text-gray-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-gray-800">{p.nome}</p>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="text-[11px] text-gray-400">{p.categoria}</span>
                      <span className="text-[11px] text-gray-400">Estoque {p.estoqueAtual}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[14px] font-bold text-primary-700">R$ {p.preco.toFixed(2)}</p>
                    <p className="text-[10px] text-gray-400 font-mono mt-0.5">{p.codigoEan}</p>
                  </div>
                </button>
              ))}
              {!search.trim() && (
                <div className="px-5 py-6">
                  <p className="text-[11px] text-gray-400 uppercase tracking-wider mb-3 font-medium">Produtos populares</p>
                  {produtos.filter((p) => p.estoqueAtual > 0).slice(0, 5).map((p) => (
                    <button
                      key={p.id}
                      onClick={() => addToCart(p)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 rounded-lg transition-colors text-left"
                    >
                      <Package size={16} className="text-gray-400" />
                      <div className="flex-1 min-w-0">
                        <p className="text-[12px] font-medium text-gray-700 truncate">{p.nome}</p>
                        <p className="text-[10px] text-gray-400">Estoque {p.estoqueAtual}</p>
                      </div>
                      <span className="text-[12px] font-semibold text-gray-800">R$ {p.preco.toFixed(2)}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Success ── */}
      {showSucesso && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl animate-slideUp text-center p-8">
            <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check size={28} className="text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Venda Concluída</h3>
            <p className="text-[13px] text-gray-400 capitalize">Pagamento via {pagamento}</p>
            <p className="text-[22px] font-bold text-primary-700 mt-3">R$ {total.toFixed(2)}</p>
          </div>
        </div>
      )}
    </>
  );
}
