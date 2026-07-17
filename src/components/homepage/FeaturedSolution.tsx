import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Play } from 'lucide-react';
import { solutions, trackEvent } from '@/data/solutions';

export const FeaturedSolution = () => {
  const featuredSolution = solutions.find(s => s.featured);
  if (!featuredSolution) return null;

  return (
    <section className="section-padding bg-background">
      <div className="container-ethias">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="badge-format bg-accent/15 text-accent mb-4 inline-block text-sm">⭐ Produit phare</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-5">
              {featuredSolution.name}
            </h2>
            <p className="text-muted-foreground text-lg mb-8 font-body leading-relaxed">{featuredSolution.longDescription}</p>

            <ul className="space-y-4 mb-10">
              {featuredSolution.benefits.map(b => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-foreground font-body">{b}</span>
                </li>
              ))}
            </ul>

            <Link
              to={`/solutions/${featuredSolution.slug}`}
              className="btn-primary text-base"
              onClick={() => trackEvent('featured_solution_click', { id: featuredSolution.id })}
            >
              Voir le cas concret
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="relative">
            <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-border flex items-center justify-center shadow-xl">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center cursor-pointer hover:bg-primary/30 hover:scale-110 transition-all duration-300">
                <Play className="w-7 h-7 text-primary ml-1" />
              </div>
            </div>
            <div className="absolute -bottom-5 -right-5 bg-card rounded-xl border border-border p-5 shadow-xl">
              <div className="text-2xl font-display font-bold text-success">{featuredSolution.mainBenefit}</div>
              <div className="text-xs text-muted-foreground font-body mt-1">Résultat mesuré chez nos clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
