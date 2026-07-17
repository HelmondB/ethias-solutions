import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ethiasLogo from '@/assets/ethias-logo.svg';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { useBasket } from '@/contexts/BasketContext';
import { trackEvent } from '@/data/solutions';

const navLinks = [
  { label: 'Solutions', href: '/solutions' },
  
  { label: 'Comprendre', href: '/contenu' },
  { label: 'Cas concrets', href: '/cas-concrets' },
  { label: 'Simuler mon besoin', href: '/configurateur' },
];

export const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems } = useBasket();
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      <div className="container-ethias flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img src={ethiasLogo} alt="Ethias Solutions" className="h-8" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map(link => (
            <Link
              key={link.href}
              to={link.href}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                location.pathname === link.href
                  ? 'text-primary bg-primary/5'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <Link
            to="/panier"
            className="relative p-2 rounded-lg hover:bg-muted transition-colors duration-200"
          >
            <ShoppingBag className="w-5 h-5 text-foreground" />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          <Link
            to="/configurateur"
            className="hidden sm:inline-flex btn-accent text-sm py-2 px-4"
            onClick={() => trackEvent('cta_obtenir_solution')}
          >
            Obtenir une solution
          </Link>

          <button
            className="lg:hidden p-2 rounded-lg hover:bg-muted"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-card border-t border-border animate-fade-in">
          <nav className="container-ethias py-4 flex flex-col gap-1">
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className="px-4 py-3 text-sm font-medium rounded-lg hover:bg-muted transition-colors duration-200"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/configurateur"
              className="btn-accent text-sm py-3 px-4 mt-2 justify-center"
              onClick={() => { setMobileOpen(false); trackEvent('cta_obtenir_solution'); }}
            >
              Obtenir une solution
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
