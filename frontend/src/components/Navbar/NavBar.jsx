import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 transition-all duration-300 ${scrolled ? 'py-3 shadow-2xl' : 'py-5'}`}
        style={{ background: 'rgba(10,14,26,0.9)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(0,212,200,0.08)' }}
      >
        <Link to="/" className="font-head font-extrabold text-xl" style={{ color: '#00d4c8' }}>
          Roshan<span style={{ color: '#e8f4f8' }}>.dev</span>
        </Link>

        <ul className="hidden md:flex gap-8 list-none">
          {NAV_LINKS.map(({ to, label }) => (
            <li key={to}>
              <Link to={to} className="text-xs tracking-widest uppercase transition-colors duration-300"
                style={{ color: pathname === to ? '#00d4c8' : '#6b8caa' }}>
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button onClick={toggleTheme}
            className="w-9 h-9 rounded-full flex items-center justify-center border transition-all"
            style={{ background: '#131d35', borderColor: '#1e2d4a', color: '#e8f4f8' }}>
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <button className="md:hidden flex flex-col gap-1.5 p-1" onClick={() => setMenuOpen(true)}>
            <span className="block w-5 h-0.5 bg-white rounded" />
            <span className="block w-5 h-0.5 bg-white rounded" />
            <span className="block w-5 h-0.5 bg-white rounded" />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center"
            style={{ background: 'rgba(10,14,26,0.97)' }}>
            <button onClick={() => setMenuOpen(false)} className="absolute top-6 right-6 text-white text-2xl">✕</button>
            {NAV_LINKS.map(({ to, label }, i) => (
              <motion.div key={to} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                <Link to={to} className="block font-head font-extrabold text-4xl mb-6 text-white hover:text-teal transition-colors"
                  onClick={() => setMenuOpen(false)}>{label}</Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}