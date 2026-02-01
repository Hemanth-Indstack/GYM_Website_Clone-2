import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <>
      {/* TOP NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="font-bold text-lg tracking-wide">
            GYM
          </div>

          {/* DESKTOP NAV LINKS */}
          <nav className="hidden md:flex items-center space-x-8 text-sm uppercase tracking-wide">
            <button
              onClick={() => scrollTo("hero")}
              className="hover:opacity-70"
            >
              About Club
            </button>

            <button
              onClick={() => scrollTo("inside")}
              className="hover:opacity-70"
            >
              Inside
            </button>

            <button
              onClick={() => scrollTo("contact")}
              className="hover:opacity-70"
            >
              Contact
            </button>
          </nav>

          {/* HAMBURGER */}
          <button
            onClick={() => setOpen(true)}
            className="space-y-1 md:hidden"
          >
            <span className="block w-6 h-[2px] bg-white" />
            <span className="block w-6 h-[2px] bg-white" />
            <span className="block w-6 h-[2px] bg-white" />
          </button>
        </div>
      </header>

      {/* OVERLAY MENU (MOBILE / OPTIONAL) */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/90 text-white">
          <button
            onClick={() => setOpen(false)}
            className="absolute top-6 right-6 text-2xl"
          >
            ✕
          </button>

          <nav className="h-full flex flex-col items-center justify-center space-y-8 text-xl uppercase tracking-wide">
            <button onClick={() => scrollTo("hero")}>
              About Club
            </button>

            <button onClick={() => scrollTo("inside")}>
              Inside
            </button>

            <button onClick={() => scrollTo("contact")}>
              Contact
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
