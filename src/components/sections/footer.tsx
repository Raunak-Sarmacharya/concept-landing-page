"use client";

const links = [
  { label: "Security", href: "https://trust.verlo.finance/" },
  { label: "Privacy", href: "https://verlo.finance/privacy.html" },
  { label: "Terms", href: "https://verlo.finance/terms.html" },
  {
    label: "Careers",
    href: "https://navy-pixie-5a8.notion.site/Work-at-Verlo-175dd22da63b4a82a3f31cc6ed6d2e39",
  },
  { label: "Contact", href: "mailto:support@verlo.finance" },
];

export function Footer() {
  return (
    <footer className="relative bg-[#1A1A18]">
      {/* Accent gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-burnt/25 to-transparent" />

      <div className="py-8 max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src="https://verlo.finance/images/verlo-logo.png"
              alt="Verlo"
              className="h-4 w-auto object-contain brightness-0 invert opacity-70"
            />
            <span className="text-xs text-cream/30 font-mono tracking-wider">&copy; 2026</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-7 text-[0.8rem] text-cream/40">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative hover:text-cream/80 transition-colors duration-200 after:content-[''] after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-px after:bg-burnt/60 after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
