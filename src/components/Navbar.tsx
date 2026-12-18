export function Navbar() {
  return (
    <header className="no-print fixed top-4 left-4 md:top-6 md:left-8 z-40">
      <nav
        aria-label="Primary Navigation"
        className="inline-flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#F6EEDF]/45 border border-[#2A1C15]/15"
      >
        {[
          { href: '#work', label: 'Work' },
          { href: '#about', label: 'About' },
          { href: '#contact', label: 'Contact' },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="px-3.5 py-1 text-xs md:text-sm font-medium text-[#2A1C15] rounded-full hover:bg-[#2A1C15] hover:text-[#F6EEDF] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A1C15]"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
