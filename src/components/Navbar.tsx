"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { nav, waLink } from "@/lib/site";
import { Button } from "./ui";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    // Permite ocultar el botón flotante de WhatsApp mientras el menú móvil está abierto.
    document.body.dataset.menu = open ? "open" : "closed";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${solid ? "border-line bg-ink/90 backdrop-blur-md" : "border-transparent"}`}>
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center gap-8 px-5 sm:px-8" aria-label="Principal">
        <Link href="/#inicio" aria-label="Flympux LAB, ir al inicio"><Logo /></Link>

        <ul className="ml-auto hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="relative text-sm text-silver-2 transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-electric after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100">{n.label}</a>
            </li>
          ))}
        </ul>

        <div className="ml-auto hidden lg:ml-0 lg:block">
          <Button href="/#contacto" size="sm">Cotizar proyecto</Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="ml-auto grid h-11 w-11 place-items-center rounded-lg border border-line-strong lg:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          <span className="relative block h-3 w-5">
            <span className={`absolute left-0 top-0 h-px w-5 bg-white transition ${open ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`absolute left-0 top-1.5 h-px w-5 bg-white transition ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 top-3 h-px w-5 bg-white transition ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </span>
        </button>
      </nav>

      <div id="menu-movil" hidden={!open} className="h-[calc(100svh-72px)] overflow-y-auto border-t border-line bg-ink lg:hidden">
        <ul className="px-5 pt-4">
          {nav.map((n, i) => (
            <li key={n.href} className="border-b border-line">
              <a href={n.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-4 font-display text-2xl text-white">
                <span className="font-mono text-xs text-white/55">{String(i + 1).padStart(2, "0")}</span>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="grid gap-3 px-5 py-8">
          <Button href="/#contacto" className="w-full" icon="none">Solicitar cotización</Button>
          <Button href={waLink()} external variant="ghost" icon="whatsapp" className="w-full">Escribir por WhatsApp</Button>
        </div>
      </div>
    </header>
  );
}
