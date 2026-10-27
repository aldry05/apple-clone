import { Link } from "react-router-dom";
import { navigationItems } from "../data/navigation";

export default function Footer() {
  return (
    <footer className="bg-gray-100 px-6 py-10 md:px-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:justify-between">
        <div>
          <h2 className="font-semibold">Apple</h2>
          <p className="mt-3 text-sm text-gray-500">
            Jelajahi semua produk Apple.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="grid grid-cols-2 gap-x-10 gap-y-3 sm:grid-cols-3"
        >
          {navigationItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="text-sm text-gray-600 hover:text-black focus-visible:outline focus-visible:outline-2"
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-gray-300 pt-5 text-sm text-gray-500">
        © 2026 Apple Project
      </div>
    </footer>
  );
}
