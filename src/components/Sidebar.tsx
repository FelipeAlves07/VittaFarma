"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingCart,
  Receipt,
  Pill,
  Package,
  CalendarClock,
  Users,
  Truck,
  Handshake,
  Wallet,
  BarChart3,
  FileText,
  UserCog,
  Settings,
  AlertTriangle,
  Heart,
  Search,
  Bell,
  ChevronDown,
} from "lucide-react";

const navItems = [
  { label: "Visão Geral", href: "/dashboard", icon: LayoutDashboard },
  { label: "PDV", href: "/pdv", icon: ShoppingCart },
  { label: "Alertas", href: "/alertas", icon: AlertTriangle },
  { label: "Vendas", href: "/vendas", icon: Receipt },
  { label: "Produtos", href: "/produtos", icon: Pill },
  { label: "Estoque", href: "/estoque", icon: Package },
  { label: "Lotes", href: "/lotes", icon: CalendarClock },
  { label: "Clientes", href: "/clientes", icon: Users },
  { label: "Compras", href: "/compras", icon: Handshake },
  { label: "Fornecedores", href: "/fornecedores", icon: Truck },
  { label: "Caixa", href: "/caixa", icon: Wallet },
  { label: "Financeiro", href: "/financeiro", icon: BarChart3 },
  { label: "Relatórios", href: "/relatorios", icon: FileText },
  { label: "Equipe", href: "/equipe", icon: UserCog },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard" || pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Desktop Rail */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 z-50 w-[60px] rail flex-col">
        <div className="flex items-center justify-center h-[52px] mb-2">
          <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
            <Heart size={15} className="text-white" strokeWidth={2.5} />
          </div>
        </div>

        <nav className="flex-1 flex flex-col items-center gap-0.5 overflow-y-auto py-1 px-1.5">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rail-item ${active ? "active" : ""}`}
                title={item.label}
              >
                <item.icon size={19} strokeWidth={active ? 2.2 : 1.8} />
              </Link>
            );
          })}
        </nav>

        <div className="flex flex-col items-center gap-1 pb-3">
          <Link
            href="/configuracoes"
            className={`rail-item ${pathname === "/configuracoes" ? "active" : ""}`}
            title="Configurações"
          >
            <Settings size={19} strokeWidth={1.8} />
          </Link>
        </div>
      </aside>

      {/* Mobile Bottom Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 px-2 py-1.5 flex justify-around">
        {navItems.slice(0, 5).map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg ${
                active ? "text-primary-600" : "text-gray-400"
              }`}
            >
              <item.icon size={20} strokeWidth={active ? 2.2 : 1.8} />
              <span className="text-[10px] font-medium">{item.label.split(" ")[0]}</span>
            </Link>
          );
        })}
        <button className="flex flex-col items-center gap-0.5 px-3 py-1.5 text-gray-400">
          <Settings size={20} strokeWidth={1.8} />
          <span className="text-[10px] font-medium">Mais</span>
        </button>
      </nav>
    </>
  );
}
