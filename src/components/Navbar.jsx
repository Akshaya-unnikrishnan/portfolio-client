
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import {
  FiArrowUpRight,
  FiMenu,
  FiX
} from 'react-icons/fi';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Internships', href: '#experience' },
    { name: 'Education', href: '#education' }
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    // <header className="fixed top-0 left-0 z-50 w-full bg-[#101014]/90 px-6 py-6 backdrop-blur-md sm:px-10 lg:px-[7%] lg:py-8">
    <header className="absolute top-0 left-0 z-50 w-full px-6 py-6 sm:px-10 lg:px-[7%] lg:py-8">

      <div className="mx-auto flex max-w-[1600px] items-center justify-between">

        {/* Logo */}

        <a
          href="#home"
          onClick={closeMenu}
          className="group font-['Manrope'] text-2xl font-extrabold tracking-[-1.5px] text-[#F4F0EA]"
        >
          akshaya
          <span className="text-[#B8A4E8] transition-colors group-hover:text-white">
            .
          </span>
        </a>

        {/* Desktop Navigation */}

        <nav className="hidden items-center gap-8 lg:flex xl:gap-10">

          {links.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              className={`relative text-[11px] font-semibold uppercase tracking-[1.5px] transition-colors duration-300 ${
                index === 0
                  ? 'text-[#B8A4E8]'
                  : 'text-[#C5C0CB] hover:text-[#B8A4E8]'
              }`}
            >
              {link.name}

              {index === 0 && (
                <span className="absolute -bottom-2 left-0 h-[2px] w-full bg-[#B8A4E8]" />
              )}
            </a>
          ))}

          <a
            href="#contact"
            className="group flex items-center gap-3 border border-white/25 px-5 py-3 text-[10px] font-bold tracking-[1.5px] text-[#F4F0EA] transition-all duration-300 hover:border-[#B8A4E8] hover:bg-[#B8A4E8] hover:text-[#101014]"
          >
            LET'S TALK

            <FiArrowUpRight className="text-base transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>

        </nav>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          className="relative z-[60] flex h-11 w-11 items-center justify-center border border-white/20 bg-[#101014]/60 text-xl text-white backdrop-blur-md lg:hidden"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

      </div>

      {/* Mobile Navigation */}

      <AnimatePresence>

        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.3 }}
            className="absolute right-0 top-0 z-50 flex min-h-screen w-[min(85vw,360px)] flex-col border-l border-white/10 bg-[#15141B] px-9 pb-12 pt-28 shadow-2xl lg:hidden"
          >

            <p className="mb-8 text-[10px] font-semibold tracking-[3px] text-[#B8A4E8]">
              NAVIGATION
            </p>

            {links.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.07 }}
                className="border-b border-white/10 py-5 font-['Manrope'] text-2xl font-semibold text-[#F4F0EA] transition-colors hover:text-[#B8A4E8]"
              >
                {link.name}
              </motion.a>
            ))}

            <a
              href="#contact"
              onClick={closeMenu}
              className="mt-9 flex items-center justify-between bg-[#B8A4E8] px-5 py-4 text-sm font-bold text-[#101014]"
            >
              LET'S TALK
              <FiArrowUpRight className="text-xl" />
            </a>

          </motion.nav>
        )}

      </AnimatePresence>

    </header>
  );
}

export default Navbar;
