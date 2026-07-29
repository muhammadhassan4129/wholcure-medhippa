'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  // Scroll Listener
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY > 20) {
            setIsScrolled(true);
          } else {
            setIsScrolled(false);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Technology', href: '/technology' },
    { name: 'Compliance', href: '/compliance' },
    { name: 'About', href: '/about' },
  ];

  const checkActive = (href) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname?.startsWith(href);
  };

  return (
    <nav 
      className={`navbar ${isScrolled ? 'scrolled' : ''}`} 
      role="navigation" 
      aria-label="Main navigation"
    >
      <div className="container nav-inner">
        <Link href="/" className="nav-logo" aria-label="WholCure MedHIPPA Home" onClick={closeMenu}>
          <div className="logo-icon" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
              <path d="M13 2L20 7V12C20 17 16 21 13 23C10 21 6 17 6 12V7L13 2Z" fill="white" opacity="0.9"/>
              <path d="M11 11H15M13 9V15" stroke="#050d1a" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <span className="logo-text-main">WholCure</span>
            <span className="logo-text-sub">MedHIPPA</span>
          </div>
        </Link>

        {/* Dynamic Mobile Menu State */}
        <ul className={`nav-links ${isOpen ? 'open active' : ''}`} role="list">
          {navItems.map((item) => {
            const isActive = checkActive(item.href);
            return (
              <li key={item.href}>
                <Link 
                  href={item.href} 
                
                  className={isActive ? 'active active-page' : ''}
                  onClick={closeMenu}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
          <li>
            <Link 
              href="/contact" 
              className={`nav-cta ${checkActive('/contact') ? 'active active-page' : ''}`}
              onClick={closeMenu}
            >
              Get Started
            </Link>
          </li>
        </ul>

        {/* Hamburger Click Event */}
        <button 
          className={`hamburger ${isOpen ? 'open' : ''}`} 
          aria-label="Toggle menu" 
          aria-expanded={isOpen}
          onClick={toggleMenu}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  );
}