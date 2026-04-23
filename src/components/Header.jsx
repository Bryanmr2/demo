import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import smLogoBlanco from "../assets/images/sm-logo-blanco.webp";
import PropTypes from "prop-types";

const navItems = [
  { label: "Servicios", to: "/servicios" },
  { label: "Planes a Futuro", to: "/planes-prevision" },
  { label: "Parque Funerario", to: "/parque" },
  { label: "Obituarios", to: "/obituarios" },
  {
    label: "Trámites en línea",
    children: [
      { label: "Facturación", to: "/facturacion" },
      { label: "Estados de Cuenta", to: "/estado-de-cuenta" },
      {
        label: "Pagos en línea de previsión",
        to: "https://funerariasanmartin.com.mx/clientes/login.html",
      },
      {
        label: "Proveedores",
        to: "https://funerariasanmartin.com.mx/proveedores/login.html",
      },
    ],
  },
  { label: "Contacto", to: "/contacto" },
];

function Header({ isSolid = false }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isDesktopDropdownOpen, setIsDesktopDropdownOpen] = useState(false);
  const [isMobileProceduresOpen, setIsMobileProceduresOpen] = useState(false);

  const desktopDropdownRef = useRef(null);
  const closeTimeoutRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const clearDesktopCloseTimeout = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const openDesktopDropdown = () => {
    clearDesktopCloseTimeout();
    setIsDesktopDropdownOpen(true);
  };

  const scheduleCloseDesktopDropdown = () => {
    clearDesktopCloseTimeout();
    closeTimeoutRef.current = window.setTimeout(() => {
      setIsDesktopDropdownOpen(false);
    }, 140);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        desktopDropdownRef.current &&
        !desktopDropdownRef.current.contains(event.target)
      ) {
        clearDesktopCloseTimeout();
        setIsDesktopDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const closeAllMenus = () => {
    setIsOpen(false);
    setIsDesktopDropdownOpen(false);
    setIsMobileProceduresOpen(false);
    clearDesktopCloseTimeout();
  };

  const toggleMobileMenu = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (!next) {
        setIsMobileProceduresOpen(false);
      }
      return next;
    });
  };

  const toggleMobileProcedures = () => {
    setIsMobileProceduresOpen((prev) => !prev);
  };

  const headerClassName =
    isScrolled || isSolid
      ? "border-b border-white/[0.10] bg-[#0B1C2C]/[0.98] backdrop-blur-2xl shadow-[0_12px_30px_rgba(3,10,18,0.18)]"
      : "bg-gradient-to-b from-[#071524]/[0.85] to-transparent";

  const navLinkClassName = ({ isActive }) =>
    `rounded-full px-2 py-1 text-[15px] transition duration-300 outline-none ${
      isActive ? "text-white font-medium" : "text-white/[0.76] hover:text-white"
    }`;

  const mobileNavLinkClassName = ({ isActive }) =>
    `rounded-2xl border px-5 py-4 font-display text-[2rem] leading-none transition outline-none ${
      isActive
        ? "border-white/[0.16] bg-white/[0.08] text-white"
        : "border-white/[0.10] bg-white/[0.04] text-white hover:bg-white/[0.07]"
    }`;

  const procedureLinkClassName = ({ isActive }) =>
    `block rounded-[1rem] px-4 py-3 text-sm transition duration-300 outline-none ${
      isActive
        ? "bg-white/[0.08] text-white"
        : "text-white/[0.76] hover:bg-white/[0.06] hover:text-white"
    }`;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${headerClassName}`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          <Link
            to="/"
            className="inline-flex shrink-0 items-center gap-4 rounded-full outline-none"
            aria-label="Ir al inicio"
            onClick={closeAllMenus}
          >
            <img
              src={smLogoBlanco}
              alt="San Martín Grupo Funerario"
              className="h-10 w-auto object-contain sm:h-11 lg:h-12"
            />
          </Link>

          <nav
            className="hidden items-center gap-5 lg:flex xl:gap-7"
            aria-label="Navegación principal"
          >
            {navItems.map((item) => {
              if (!item.children) {
                return (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    className={navLinkClassName}
                  >
                    {item.label}
                  </NavLink>
                );
              }

              return (
                <div
                  key={item.label}
                  ref={desktopDropdownRef}
                  className="relative"
                  onMouseEnter={openDesktopDropdown}
                  onMouseLeave={scheduleCloseDesktopDropdown}
                >
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-full px-2 py-1 text-[15px] text-white/[0.76] transition duration-300 hover:text-white outline-none"
                    aria-expanded={isDesktopDropdownOpen}
                    onClick={() => {
                      clearDesktopCloseTimeout();
                      setIsDesktopDropdownOpen((prev) => !prev);
                    }}
                  >
                    <span>{item.label}</span>
                    <svg
                      viewBox="0 0 20 20"
                      className={`h-4 w-4 transition duration-300 ${
                        isDesktopDropdownOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M5 7.5 10 12.5 15 7.5" />
                    </svg>
                  </button>

                  <div className="absolute left-1/2 top-full h-3 w-[290px] -translate-x-1/2" />

                  <div
                    className={`absolute left-1/2 top-full z-20 w-[290px] -translate-x-1/2 pt-3 transition duration-300 ${
                      isDesktopDropdownOpen
                        ? "pointer-events-auto translate-y-0 opacity-100"
                        : "pointer-events-none -translate-y-1 opacity-0"
                    }`}
                  >
                    <div className="rounded-[1.3rem] border border-white/[0.10] bg-[#071524]/[0.96] p-2 shadow-[0_18px_40px_rgba(0,0,0,0.28)] backdrop-blur-2xl">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.label}
                          to={child.to}
                          className={procedureLinkClassName}
                          onClick={closeAllMenus}
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="hidden lg:flex lg:items-center lg:gap-3">
            <a
              href="tel:+526624760848"
              className="inline-flex items-center justify-center rounded-full bg-[#265C9A] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(0,0,0,0.25)] transition duration-300 hover:bg-[#1f4a7c]"
            >
              Atención inmediata
            </a>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.15] bg-white/[0.06] text-white outline-none lg:hidden"
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isOpen}
            onClick={toggleMobileMenu}
          >
            <span className="sr-only">Menú</span>
            <div className="flex flex-col gap-1.5">
              <span
                className={`block h-px w-5 bg-current transition ${
                  isOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-5 bg-current transition ${
                  isOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-px w-5 bg-current transition ${
                  isOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-[#071524]/[0.98] px-6 pb-8 pt-28 backdrop-blur-3xl transition duration-500 lg:hidden ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="mx-auto flex h-full max-w-md flex-col overflow-y-auto pb-10">
          <nav className="flex flex-col gap-3" aria-label="Menú móvil">
            {navItems.map((item) => {
              if (!item.children) {
                return (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    className={mobileNavLinkClassName}
                    onClick={closeAllMenus}
                  >
                    {item.label}
                  </NavLink>
                );
              }

              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/[0.10] bg-white/[0.04]"
                >
                  <button
                    type="button"
                    className="flex w-full items-center justify-between px-5 py-4 text-left font-display text-[2rem] leading-none text-white outline-none"
                    aria-expanded={isMobileProceduresOpen}
                    onClick={toggleMobileProcedures}
                  >
                    <span>{item.label}</span>
                    <svg
                      viewBox="0 0 20 20"
                      className={`h-5 w-5 transition duration-300 ${
                        isMobileProceduresOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M5 7.5 10 12.5 15 7.5" />
                    </svg>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      isMobileProceduresOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-3 pb-3 pt-1">
                        {item.children.map((child) => (
                          <NavLink
                            key={child.label}
                            to={child.to}
                            className={procedureLinkClassName}
                            onClick={closeAllMenus}
                          >
                            {child.label}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="mt-8 rounded-[1.8rem] border border-white/[0.10] bg-white/[0.05] p-5">
            <p className="text-sm leading-7 text-white/[0.72] text-center">
              Acompañamiento humano, orientación inmediata y atención continua
              todos los días.
            </p>

            <div className="mt-5 flex flex-col gap-3">
              <a
                href="tel:+526624760848"
                className="inline-flex w-full items-center justify-center rounded-full bg-[#265C9A] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(0,0,0,0.25)] transition duration-300 hover:bg-[#1f4a7c]"
                onClick={closeAllMenus}
              >
                Atención inmediata
              </a>

              <a
                href="https://wa.me/526624760848"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/[0.18] bg-white/[0.06] px-6 py-3.5 text-sm font-medium text-white transition duration-300 hover:bg-white/[0.10]"
                onClick={closeAllMenus}
              >
                Escribir por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

Header.propTypes = {
  isSolid: PropTypes.bool,
};

export default Header;
