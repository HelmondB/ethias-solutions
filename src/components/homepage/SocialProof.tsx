import { Star } from 'lucide-react';
import { testimonials, clientLogos } from '@/data/solutions';

export const SocialProof = () => (
  <section className="section-padding bg-muted/50">
    <div className="container-ethias">
      <div className="text-center mb-12">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
          Ils nous font confiance
        </h2>
        <p className="text-muted-foreground text-lg font-body">
          Plus de 850 entreprises accompagnées dans leur démarche de prévention.
        </p>
      </div>

      {/* Client logos */}
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-16">
        {clientLogos.map(name => (
          <div key={name} className="px-5 py-3 bg-card rounded-lg border border-border text-sm font-medium text-muted-foreground font-display hover:border-primary/20 hover:text-foreground transition-all duration-300">
            {name}
          </div>
        ))}
      </div>

      {/* Testimonials */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.slice(0, 6).map(t => (
          <div key={t.id} className="card-ethias p-6 hover-lift">
            <div className="flex gap-0.5 mb-4">
              {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-accent text-accent" />)}
            </div>
            <p className="text-foreground mb-5 font-body text-sm leading-relaxed">« {t.quote} »</p>
            <div className="flex items-center gap-3 pt-4 border-t border-border">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-display font-bold text-primary text-sm flex-shrink-0">
                {t.logoPlaceholder}
              </div>
              <div>
                <div className="font-display font-semibold text-sm text-foreground">{t.author}</div>
                <div className="text-xs text-muted-foreground font-body">{t.role} — {t.company}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
