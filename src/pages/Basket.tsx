import { Link } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag, Send, CheckCircle, Shield } from 'lucide-react';
import { useBasket } from '@/contexts/BasketContext';
import { trackEvent } from '@/data/solutions';

const Basket = () => {
  const { items, removeItem, clearBasket, totalItems } = useBasket();

  if (totalItems === 0) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-muted-foreground" />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground mb-3">Votre panier est vide</h1>
          <p className="text-muted-foreground font-body mb-2">Vous n'avez pas encore ajouté de solutions à votre pack.</p>
          <p className="text-sm text-muted-foreground font-body mb-8">Explorez notre catalogue ou utilisez le simulateur pour recevoir des recommandations personnalisées.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/solutions" className="btn-primary">Découvrir les solutions</Link>
            <Link to="/configurateur" className="btn-outline">Simuler mon besoin</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      <section className="bg-gradient-to-br from-primary/5 to-background py-12">
        <div className="container-ethias">
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">Mon pack solutions</h1>
          <p className="text-muted-foreground font-body">{totalItems} solution{totalItems > 1 ? 's' : ''} sélectionnée{totalItems > 1 ? 's' : ''} — prêtes pour votre demande de devis.</p>
        </div>
      </section>

      <div className="container-ethias py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Solution list */}
          <div className="lg:col-span-2">
            <div className="space-y-4 mb-6">
              {items.map(({ solution }) => (
                <div key={solution.id} className="card-ethias p-5 flex items-center gap-4 group">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <Link to={`/solutions/${solution.slug}`} className="font-display font-semibold text-foreground hover:text-primary transition-colors truncate block">
                      {solution.name}
                    </Link>
                    <p className="text-sm text-muted-foreground font-body">{solution.format} • {solution.priceRange}</p>
                    <p className="text-xs text-muted-foreground font-body mt-1">{solution.mainBenefit}</p>
                  </div>
                  <button
                    onClick={() => { removeItem(solution.id); trackEvent('solution_removed_from_basket', { id: solution.id }); }}
                    className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all duration-200 opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <Link to="/solutions" className="btn-outline text-sm py-2.5">Ajouter des solutions</Link>
              <button onClick={() => { clearBasket(); trackEvent('basket_cleared'); }} className="text-sm text-muted-foreground hover:text-destructive transition-colors font-body px-3 py-2.5">
                Vider le panier
              </button>
            </div>
          </div>

          {/* Sticky summary panel */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="card-ethias p-6 border-primary/20 bg-gradient-to-br from-card to-primary/5">
                <h3 className="font-display font-semibold text-foreground mb-4">Récapitulatif</h3>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground font-body">Solutions</span>
                    <span className="font-display font-semibold text-foreground">{totalItems}</span>
                  </div>
                  <div className="border-t border-border pt-3">
                    <ul className="space-y-1.5">
                      {items.map(({ solution }) => (
                        <li key={solution.id} className="text-xs text-muted-foreground font-body flex justify-between">
                          <span className="truncate mr-2">{solution.name}</span>
                          <span className="flex-shrink-0 text-foreground">{solution.priceRange}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Link
                  to="/configurateur"
                  className="btn-accent w-full justify-center text-sm py-3 mb-3"
                  onClick={() => trackEvent('basket_to_quote')}
                >
                  <Send className="w-4 h-4" /> Demander un devis
                </Link>

                <div className="space-y-2 mt-4">
                  {['Sans engagement', 'Réponse sous 24h', 'Devis sur mesure'].map(item => (
                    <div key={item} className="flex items-center gap-2 text-xs text-muted-foreground font-body">
                      <CheckCircle className="w-3.5 h-3.5 text-success flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust element */}
              <div className="mt-4 p-4 bg-muted/50 rounded-xl border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-4 h-4 text-primary" />
                  <span className="text-sm font-display font-semibold text-foreground">Vos données sont protégées</span>
                </div>
                <p className="text-xs text-muted-foreground font-body">
                  Aucune donnée bancaire n'est requise. Votre panier sert uniquement à préparer votre demande de devis.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Basket;
