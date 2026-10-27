import { useRef, useState } from "react";
import { FaApple, FaBars, FaSearch, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

import { navigationItems } from "../data/navigation";
import { useNavbarEntranceAnimation } from "../animations/components/navbar";

function NavigationLinks({ onNavigate, className = "" }) {
  return (
    <div className={className}>
      {navigationItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          onClick={onNavigate}
          className="rounded-lg p-2 text-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          {item.name}
        </Link>
      ))}
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quickLinksOpen, setQuickLinksOpen] = useState(false);
  const navRef = useRef(null);

  useNavbarEntranceAnimation(navRef);

  const closeMenus = () => {
    setMobileOpen(false);
    setQuickLinksOpen(false);
  };

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className="navbar fixed left-0 top-0 z-50 w-full bg-gray-50/95 px-4 backdrop-blur lg:px-8"
    >
      <div className="mx-auto flex h-11 max-w-7xl items-center justify-between lg:justify-center lg:gap-4">
        <Link
          to="/"
          aria-label="Apple project home"
          onClick={closeMenus}
          className="p-2"
        >
          <FaApple aria-hidden="true" className="text-lg" />
        </Link>

        <NavigationLinks className="hidden items-center justify-center gap-1 lg:flex xl:gap-2" />

        <button
          type="button"
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((open) => !open)}
          className="rounded p-2 focus-visible:outline focus-visible:outline-2 lg:hidden"
        >
          {mobileOpen ? (
            <FaTimes aria-hidden="true" />
          ) : (
            <FaBars aria-hidden="true" />
          )}
        </button>

        <div className="relative hidden lg:block">
          <button
            type="button"
            aria-label="Open quick navigation"
            aria-expanded={quickLinksOpen}
            aria-controls="quick-navigation"
            onClick={() => setQuickLinksOpen((open) => !open)}
            className="rounded p-2 focus-visible:outline focus-visible:outline-2"
          >
            <FaSearch aria-hidden="true" className="text-sm" />
          </button>
          {quickLinksOpen && (
            <NavigationLinks
              onNavigate={closeMenus}
              className="absolute right-0 top-10 grid w-52 rounded-xl bg-white p-2 shadow-lg"
            />
          )}
        </div>
      </div>

      {mobileOpen && (
        <NavigationLinks
          onNavigate={closeMenus}
          className="grid max-h-[calc(100dvh-2.75rem)] overflow-y-auto border-t border-gray-200 bg-gray-50 px-3 py-2 lg:hidden"
        />
      )}
    </nav>
  );
}
