"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import FlowacordLogo from "./FlowacordLogo";
import { customEase } from "./MotionWrappers";
import { HERO_PRODUCTS, ProductMark, ProductName } from "./heroProducts";

type MenuKey = "products" | "industries" | "signin";

/** Each link jumps to that industry's card in the Industries section. */
const INDUSTRY_LINKS = [
  { label: "Manufacturing & engineering", href: "#industry-manufacturing" },
  { label: "Wholesale & distribution", href: "#industry-wholesale" },
  { label: "Multi-branch retail", href: "#industry-retail" },
  { label: "Professional services", href: "#industry-services" },
  { label: "Logistics & transport", href: "#industry-logistics" },
  { label: "Healthcare & pharma", href: "#industry-healthcare" },
];

const menuMotion = (centered: boolean) => ({
  initial: { opacity: 0, y: 8, x: centered ? "-50%" : 0 },
  animate: { opacity: 1, y: 0, x: centered ? "-50%" : 0 },
  exit: { opacity: 0, y: 8, x: centered ? "-50%" : 0 },
  transition: { duration: 0.18, ease: customEase },
});

export default function HeroNav() {
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  // A menu opened by hovering stays open on the first click, so a hover-then-click doesn't close it.
  const openedByHover = useRef(false);

  // Close menus on Escape or on a click outside the nav.
  useEffect(() => {
    if (!openMenu && !mobileOpen) return;

    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (openMenu) document.getElementById(`nav-${openMenu}-trigger`)?.focus();
      if (mobileOpen) document.getElementById("nav-mobile-trigger")?.focus();
      setOpenMenu(null);
      setMobileOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu, mobileOpen]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const hoverOpen = (key: MenuKey) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    if (openMenu !== key) openedByHover.current = true;
    setOpenMenu(key);
  };

  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 160);
  };

  const toggle = (key: MenuKey) => {
    if (openMenu === key && openedByHover.current) {
      openedByHover.current = false;
      return;
    }
    openedByHover.current = false;
    setOpenMenu((current) => (current === key ? null : key));
  };

  // Close a menu when keyboard focus moves out of it.
  const blurClose = (key: MenuKey) => (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setOpenMenu((current) => (current === key ? null : current));
    }
  };

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const dropdownProps = (key: MenuKey) => ({
    className: "nav-item",
    onPointerEnter: hoverOpen(key),
    onPointerLeave: hoverClose,
    onBlur: blurClose(key),
  });

  const triggerProps = (key: MenuKey) => ({
    id: `nav-${key}-trigger`,
    type: "button" as const,
    "aria-expanded": openMenu === key,
    "aria-controls": `nav-${key}-menu`,
    onClick: () => toggle(key),
  });

  return (
    <motion.nav
      ref={navRef}
      className="hero-nav"
      aria-label="Main"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: customEase }}
    >
      <a href="#" className="hero-nav-logo" aria-label="Flowacord home">
        <FlowacordLogo size={30} />
      </a>

      {/* Desktop links */}
      <div className="hero-nav-links">
        <div {...dropdownProps("products")}>
          <button className="nav-link" {...triggerProps("products")}>
            Products
            <ChevronDown size={14} className="nav-chevron" aria-hidden="true" />
          </button>
          <AnimatePresence>
            {openMenu === "products" && (
              <motion.div id="nav-products-menu" className="nav-menu nav-menu--center" {...menuMotion(true)}>
                <div className="nav-menu-panel nav-menu-panel--products">
                  {HERO_PRODUCTS.map((product) => (
                    <a key={product.key} href={product.href} className="nav-menu-item" onClick={closeAll}>
                      <ProductMark product={product} size={38} />
                      <span>
                        <span className="nav-menu-title">
                          <ProductName product={product} />
                        </span>
                        <span className="nav-menu-sub">{product.tagline}</span>
                      </span>
                    </a>
                  ))}
                  <div className="nav-menu-sep" />
                  <a href="#products" className="nav-menu-item nav-menu-item--quiet" onClick={closeAll}>
                    See both products side by side
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <a href="#tally" className="nav-link">
          Tally Connect
        </a>

        <div {...dropdownProps("industries")}>
          <button className="nav-link" {...triggerProps("industries")}>
            Industries
            <ChevronDown size={14} className="nav-chevron" aria-hidden="true" />
          </button>
          <AnimatePresence>
            {openMenu === "industries" && (
              <motion.div id="nav-industries-menu" className="nav-menu nav-menu--center" {...menuMotion(true)}>
                <div className="nav-menu-panel nav-menu-panel--list">
                  {INDUSTRY_LINKS.map((industry) => (
                    <a key={industry.href} href={industry.href} className="nav-menu-item" onClick={closeAll}>
                      {industry.label}
                    </a>
                  ))}
                  <div className="nav-menu-sep" />
                  <a href="#custom-solutions" className="nav-menu-item nav-menu-item--quiet" onClick={closeAll}>
                    Something else? Let&apos;s talk
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <a href="#philosophy" className="nav-link">
          Philosophy
        </a>
      </div>

      {/* Desktop actions */}
      <div className="hero-nav-actions">
        <div {...dropdownProps("signin")}>
          <button className="nav-link" {...triggerProps("signin")}>
            Sign in
          </button>
          <AnimatePresence>
            {openMenu === "signin" && (
              <motion.div id="nav-signin-menu" className="nav-menu nav-menu--end" {...menuMotion(false)}>
                <div className="nav-menu-panel nav-menu-panel--signin">
                  {HERO_PRODUCTS.map((product) => (
                    <a
                      key={product.key}
                      href={product.appUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nav-menu-item"
                      onClick={closeAll}
                    >
                      <ProductMark product={product} size={30} />
                      <span>
                        <span className="nav-menu-title">
                          <ProductName product={product} />
                        </span>
                        <span className="nav-menu-sub">{product.appUrl.replace("https://", "")}</span>
                      </span>
                      <ArrowUpRight size={15} className="nav-menu-external" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <a href="#contact" className="btn-primary nav-cta">
          Book a demo
          <ArrowRight size={15} aria-hidden="true" />
        </a>
      </div>

      {/* Mobile menu button */}
      <button
        id="nav-mobile-trigger"
        type="button"
        className="mobile-nav-toggle"
        aria-expanded={mobileOpen}
        aria-controls="nav-mobile-menu"
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        onClick={() => setMobileOpen((open) => !open)}
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="nav-mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: customEase }}
          >
            <p className="mobile-menu-label">Products</p>
            {HERO_PRODUCTS.map((product) => (
              <a key={product.key} href={product.href} className="mobile-menu-product" onClick={closeAll}>
                <ProductMark product={product} size={38} />
                <span>
                  <span className="nav-menu-title">
                    <ProductName product={product} />
                  </span>
                  <span className="nav-menu-sub">{product.tagline}</span>
                </span>
              </a>
            ))}

            <div className="mobile-menu-links">
              <a href="#tally" onClick={closeAll}>
                Tally Connect
              </a>
              <a href="#industries" onClick={closeAll}>
                Industries
              </a>
              <a href="#philosophy" onClick={closeAll}>
                Philosophy
              </a>
            </div>

            <p className="mobile-menu-label">Sign in</p>
            <div className="mobile-menu-signin">
              {HERO_PRODUCTS.map((product) => (
                <a key={product.key} href={product.appUrl} target="_blank" rel="noopener noreferrer" onClick={closeAll}>
                  <span>
                    <ProductName product={product} />
                  </span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ))}
            </div>

            <a href="#contact" className="btn-primary mobile-menu-cta" onClick={closeAll}>
              Book a demo
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
