// frontend/src/components/Footer.js
function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-10 border-t border-sky-800 bg-sky-900 text-sky-100">
      <div className="max-w-6xl mx-auto px-4 py-5 grid gap-3 sm:grid-cols-2 items-start">
        {/* LEFT: Brand + tagline */}
        <div className="space-y-1">
          <h3 className="text-sm sm:text-base font-semibold">
            Aksith – Sri Lanka Online Marketplace
          </h3>
          <p className="text-xs sm:text-sm text-sky-200">
            Buy and sell vehicles, property, electronics and more across Sri
            Lanka. Simple, fast and secure classifieds platform built for you.
          </p>
          <p className="text-[11px] text-sky-300">
            © {year} <span className="font-semibold text-white">Aksith</span>.{" "}
            All rights reserved.
          </p>
        </div>

        {/* RIGHT: small links / contact */}
        <div className="space-y-1 text-xs sm:text-sm sm:text-right">
          <p className="text-sky-200">
            <span className="font-semibold">About:</span> Final year project /
            practice app inspired by Ikman.lk classifieds.
          </p>
          <p className="text-sky-200">
            <span className="font-semibold">Support:</span> support@aksith.lk
            (demo)
          </p>
          <p className="text-[11px] text-sky-300">
            Built with{" "}
            <span className="font-semibold">React</span>,{" "}
            <span className="font-semibold">Node.js</span>,{" "}
            <span className="font-semibold">Express</span> &{" "}
            <span className="font-semibold">MongoDB</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;