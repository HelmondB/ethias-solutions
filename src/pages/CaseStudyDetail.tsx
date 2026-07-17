import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronRight, Shield } from 'lucide-react';
import { solutions, trackEvent } from '@/data/solutions';

const CaseStudyDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const solution = solutions.find(s => s.slug === slug && s.caseStudy);

  if (!solution || !solution.caseStudy) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-muted-foreground" />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground mb-3">Étude de cas non trouvée</h1>
          <p className="text-muted-foreground font-body mb-6">Cette étude de cas n'existe pas ou a été déplacée.</p>
          <Link to="/cas-concrets" className="btn-primary">Retour aux cas concrets</Link>
        </div>
      </div>
    );
  }

  const cs = solution.caseStudy;
  const otherCases = solutions.filter(s => s.id !== solution.id && s.caseStudy).slice(0, 3);

  return (
    <div className="min-h-screen pt-20 bg-background">
      {/* Breadcrumb */}
      <div className="bg-muted/50 border-b border-border">
        <div className="container-ethias py-3 flex items-center gap-2 text-sm text-muted-foreground font-body">
          <Link to="/" className="hover:text-foreground transition-colors">Accueil</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/cas-concrets" className="hover:text-foreground transition-colors">Cas concrets</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground font-medium truncate">{cs.client}</span>
        </div>
      </div>

      {/* Hero — Springbok-inspired two-column layout */}
      <section className="container-ethias pt-12 pb-16">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {solution.problematiques.map(p => (
            <span key={p} className="badge-format border border-primary/30 text-primary text-sm capitalize">{p}</span>
          ))}
          <span className="badge-format border border-border text-muted-foreground text-sm">{solution.format}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left column — visual + client info */}
          <div>
            {/* Placeholder image */}
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-accent/5 border border-border flex items-center justify-center mb-6 overflow-hidden">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-10 h-10 text-primary/60" />
                </div>
                <p className="text-sm text-muted-foreground font-body">{cs.client}</p>
              </div>
            </div>

            {/* Client info grid */}
            <div className="grid grid-cols-2 gap-px bg-border rounded-xl overflow-hidden">
              <div className="bg-card p-5">
                <p className="text-xs text-muted-foreground font-body mb-1">Client</p>
                <p className="font-display font-bold text-foreground">{cs.client}</p>
              </div>
              <div className="bg-card p-5">
                <p className="text-xs text-muted-foreground font-body mb-1">Secteur</p>
                <p className="font-display font-bold text-foreground capitalize">{solution.secteurs[0]}</p>
              </div>
              <div className="bg-card p-5">
                <p className="text-xs text-muted-foreground font-body mb-1">Format</p>
                <p className="font-display font-bold text-foreground capitalize">{solution.format}</p>
              </div>
              <div className="bg-card p-5">
                <p className="text-xs text-muted-foreground font-body mb-1">Solution</p>
                <Link to={`/solutions/${solution.slug}`} className="font-display font-bold text-primary hover:underline">
                  {solution.name}
                </Link>
              </div>
            </div>
          </div>

          {/* Right column — title + executive summary + metrics */}
          <div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-8 leading-tight">
              {cs.result}
            </h1>

            <h2 className="font-display text-xl font-semibold text-foreground mb-4">Le contexte</h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-8 text-lg">
              {cs.challenge}
            </p>

            <h2 className="font-display text-xl font-semibold text-foreground mb-6">Résultats</h2>
            <div className="space-y-4">
              {cs.metrics.map((m, i) => (
                <div key={i} className="flex items-baseline justify-between border-b border-border pb-4">
                  <span className="font-display text-3xl sm:text-4xl font-bold text-primary">{m.split(' ')[0]}</span>
                  <span className="text-muted-foreground font-body text-sm text-right max-w-[60%]">
                    {m.split(' ').slice(1).join(' ')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Deep dive sections */}
      <section className="bg-muted/50 border-t border-border">
        <div className="container-ethias py-16">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-6">Le défi</h2>
            <p className="text-muted-foreground font-body text-lg leading-relaxed mb-12">
              {cs.challenge} Pour relever ce défi, {cs.client} a fait appel à notre solution <strong className="text-foreground">{solution.name}</strong>.
            </p>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-6">Notre approche</h2>
            {solution.implementationSteps ? (
              <div className="space-y-6 mb-12">
                {solution.implementationSteps.map((step, i) => (
                  <div key={i} className="flex items-start gap-5">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <span className="font-display font-bold text-primary text-sm">{i + 1}</span>
                    </div>
                    <div className="pt-2">
                      <p className="font-body text-foreground font-medium">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground font-body text-lg leading-relaxed mb-12">
                Grâce à un déploiement structuré de notre solution {solution.name.toLowerCase()}, nous avons pu adresser les besoins spécifiques de {cs.client} en matière de prévention.
              </p>
            )}

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-6">L'impact</h2>
            <div className="card-ethias p-8">
              <p className="text-lg font-display font-semibold text-foreground mb-6">{cs.result}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {cs.metrics.map((m, i) => (
                  <div key={i} className="text-center p-4 rounded-xl bg-primary/5">
                    <p className="font-display text-2xl font-bold text-primary mb-1">{m.split(' ')[0]}</p>
                    <p className="text-xs text-muted-foreground font-body">{m.split(' ').slice(1).join(' ')}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="py-12 bg-primary">
        <div className="container-ethias flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-xl font-bold text-primary-foreground mb-1">
              Vous souhaitez des résultats similaires ?
            </h3>
            <p className="text-primary-foreground/70 font-body text-sm">
              Découvrez la solution utilisée par {cs.client} ou simulez votre besoin.
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <Link
              to={`/solutions/${solution.slug}`}
              onClick={() => trackEvent('case_to_solution', { slug: solution.slug })}
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-5 py-2.5 rounded-lg hover:opacity-90 transition-all duration-200 text-sm"
            >
              Voir la solution <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/configurateur"
              className="inline-flex items-center gap-2 bg-primary-foreground/10 text-primary-foreground font-semibold px-5 py-2.5 rounded-lg hover:bg-primary-foreground/20 transition-all duration-200 text-sm border border-primary-foreground/20"
            >
              Simuler mon besoin
            </Link>
          </div>
        </div>
      </section>

      {/* Other case studies */}
      {otherCases.length > 0 && (
        <section className="section-padding bg-background">
          <div className="container-ethias">
            <div className="flex items-center justify-between mb-10">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">Autres cas concrets</h2>
              <Link to="/cas-concrets" className="text-sm text-primary font-body font-medium hover:underline flex items-center gap-1">
                Tous les cas <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherCases.map(s => (
                <Link
                  key={s.id}
                  to={`/cas-concrets/${s.slug}`}
                  className="card-ethias p-6 hover:border-primary/30 hover-lift group"
                >
                  <span className="badge-format bg-primary/10 text-primary mb-3 inline-block">{s.format}</span>
                  <p className="text-sm text-muted-foreground font-body mb-1">{s.caseStudy!.client}</p>
                  <h3 className="font-display font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {s.caseStudy!.result}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {s.caseStudy!.metrics.slice(0, 2).map(m => (
                      <span key={m} className="text-xs font-medium text-primary bg-primary/5 px-2.5 py-1 rounded-full">
                        {m}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Back link */}
      <div className="container-ethias pb-12">
        <Link to="/cas-concrets" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary font-body text-sm transition-colors">
          <ArrowLeft className="w-4 h-4" /> Retour aux cas concrets
        </Link>
      </div>
    </div>
  );
};

export default CaseStudyDetail;
