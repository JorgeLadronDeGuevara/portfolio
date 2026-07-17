"use client";

import { useState } from "react";
import { Globe, Menu, X } from "lucide-react";

import { siteConfig } from "@/config/site";
import { useLanguage } from "@/hooks/useLanguage";

export default function Navbar() {
  const { language, changeLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigationItems = [
    { label: t.nav.home, href: "#" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.work, href: "#work" },
    { label: t.nav.principles, href: "#principles" },
    { label: t.nav.stack, href: "#stack" },
    { label: t.nav.contact, href: "#contact" },
  ];

  const toggleLanguage = () => {
    changeLanguage(language === "en" ? "es" : "en");
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#05070d]/90 backdrop-blur-xl">
      <nav
        className="
          mx-auto
          flex
          h-20
          max-w-7xl
          items-center
          justify-between
          px-4
          sm:px-6
          lg:px-8
        "
      >
        <a
          href="#"
          onClick={closeMenu}
          className="
            shrink-0
            text-xl
            font-black
            tracking-tight
            text-white
            sm:text-2xl
          "
        >
          {siteConfig.shortName}
        </a>

        {/* Navegación de escritorio */}
        <div className="hidden items-center gap-6 text-sm text-white/70 lg:flex xl:gap-8">
          {navigationItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Selector de idioma */}
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={
              language === "en"
                ? "Cambiar idioma a español"
                : "Change language to English"
            }
            className="
              flex
              items-center
              gap-1.5
              rounded-xl
              border
              border-white/10
              px-3
              py-3
              text-xs
              font-bold
              text-white/80
              transition
              hover:border-white/20
              hover:bg-white/10
              hover:text-white
              sm:px-4
            "
          >
            <Globe className="h-4 w-4" />
            <span>{language === "en" ? "ES" : "EN"}</span>
          </button>

          {/* Botón de contacto en escritorio */}
          <a
            href="#contact"
            className="
              hidden
              rounded-xl
              bg-blue-600
              px-5
              py-3
              text-sm
              font-semibold
              text-white
              transition
              hover:bg-blue-500
              sm:inline-flex
            "
          >
            {t.nav.contact}
          </a>

          {/* Botón hamburguesa */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((current) => !current)}
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMenuOpen}
            className="
              inline-flex
              h-11
              w-11
              items-center
              justify-center
              rounded-xl
              border
              border-white/10
              text-white
              transition
              hover:border-white/20
              hover:bg-white/10
              lg:hidden
            "
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Menú móvil y tablet */}
      <div
        className={`
          overflow-hidden
          border-t
          border-white/10
          bg-[#05070d]/95
          transition-all
          duration-300
          lg:hidden
          ${
            isMenuOpen
              ? "max-h-[520px] opacity-100"
              : "pointer-events-none max-h-0 opacity-0"
          }
        `}
      >
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <div className="grid gap-2">
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="
                  rounded-xl
                  px-4
                  py-3
                  text-sm
                  font-medium
                  text-white/75
                  transition
                  hover:bg-white/[0.06]
                  hover:text-white
                "
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Contacto dentro del menú para móviles pequeños */}
          <a
            href="#contact"
            onClick={closeMenu}
            className="
              mt-3
              flex
              items-center
              justify-center
              rounded-xl
              bg-blue-600
              px-5
              py-3
              text-sm
              font-semibold
              text-white
              transition
              hover:bg-blue-500
              sm:hidden
            "
          >
            {t.nav.contact}
          </a>
        </div>
      </div>
    </header>
  );
}