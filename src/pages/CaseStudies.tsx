import { useState } from 'react';
import { Link } from 'react-router-dom';
import { solutions, trackEvent } from '@/data/solutions';
import { ArrowRight, SlidersHorizontal, X } from 'lucide-react';

import translogImg from '@/assets/cases/translog.jpg';
import batiproImg from '@/assets/cases/batipro.jpg';
import industrietechImg from '@/assets/cases/industrietech.jpg';
import cargofleetImg from '@/assets/cases/cargofleet.jpg';
import metalproImg from '@/assets/cases/metalpro.jpg';

const caseImages: Record<string, string> = {
  'TransLog SA': translogImg,
  'BatiPro Group': batiproImg,
  'IndustrieTech': industrietechImg,
  'CargoFleet International': cargofleetImg,
  'MétalPro Industries': metalproImg,
};

const caseStudies = solutions
  .filter(s => s.caseStudy)
  .map(s => ({
    solutionSlug: s.slug,
    solutionName: s.name,
    format: s.format,
    secteurs: s.secteurs,
    problematiques: s.problematiques,
    client: s.caseStudy!.client,
    challenge: s.caseStudy!.challenge,
    result: s.caseStudy!.result,
    metrics: s.caseStudy!.metrics,
    image: caseImages[s.caseStudy!.client] || '',
  }));

const allTags = Array.from(new Set(caseStudies.flatMap(cs => cs.problematiques)));

const CaseStudies = () => {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = activeFilter
    ? caseStudies.filter(cs => cs.problematiques.includes(activeFilter))
    : caseStudies;

  return (
    <div className="min-h-screen pt-20 bg-background">
      {/* Hero header */}
      <section className="container-ethias pt-10 pb-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-2">
              Nos <span className="text-primary">cas concrets</span>
            </h1>
            <p className="text-muted-foreground text-lg font-body max-w-lg">
              Découvrez les résultats obtenus par nos clients grâce à nos solutions de prévention.
            </p>
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-medium transition-all duration-200 shrink-0 ${
              showFilters || activeFilter
                ? 'border-primary bg-primary/5 text-primary'
                : 'border-border text-foreground hover:border-primary/40'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filtres
            {activeFilter && (
              <span className="w-2 h-2 rounded-full bg-primary" />
            )}
          </button>
        </div>

        {/* Filter pills */}
        {showFilters && (
          <div className="flex flex-wrap gap-2 mt-6 animate-fade-in">
            {activeFilter && (
              <button
                onClick={() => setActiveFilter(null)}
                className="inline-flex items-center gap-1.5 badge-format bg-primary text-primary-foreground text-sm"
              >
                <X className="w-3 h-3" /> Tout afficher
              </button>
            )}
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setActiveFilter(activeFilter === tag ? null : tag)}
                className={`badge-format text-sm transition-all duration-200 ${
                  activeFilter === tag
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Card grid — Springbok-inspired */}
      <section className="container-ethias pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((cs, i) => (
            <Link
              key={i}
              to={`/cas-concrets/${cs.solutionSlug}`}
              onClick={() => trackEvent('case_study_click', { client: cs.client })}
              className="group relative block rounded-2xl overflow-hidden aspect-[4/5] cursor-pointer"
            >
              {/* Background image */}
              {cs.image && (
                <img src={cs.image} alt={cs.client} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
              )}
              <div className="absolute inset-0 bg-gradient-to-b from-foreground/10 via-foreground/20 to-foreground/80" />

              {/* Tag — top left */}
              <div className="absolute top-4 left-4 z-10">
                <span className="inline-block bg-primary/90 backdrop-blur-sm text-primary-foreground text-xs font-semibold px-3 py-1.5 rounded-full">
                  {cs.format}
                </span>
              </div>

              {/* Metrics floating — top right */}
              <div className="absolute top-4 right-4 z-10 flex flex-col gap-1.5 items-end">
                {cs.metrics.slice(0, 2).map((m, j) => (
                  <span key={j} className="bg-card/90 backdrop-blur-sm text-foreground text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
                    {m}
                  </span>
                ))}
              </div>

              {/* Bottom content overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                <p className="text-card/80 text-sm font-medium font-body mb-1">
                  {cs.client}
                </p>
                <h3 className="font-display font-bold text-card text-lg leading-snug mb-3 line-clamp-3 group-hover:text-primary-foreground transition-colors duration-200">
                  {cs.result}
                </h3>

                {/* Secteur pills */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {cs.secteurs.slice(0, 2).map(s => (
                    <span key={s} className="text-xs font-medium text-card/70 bg-card/10 backdrop-blur-sm px-2.5 py-1 rounded-full border border-card/10">
                      {s}
                    </span>
                  ))}
                </div>

                {/* Arrow CTA */}
                <div className="flex items-center justify-between">
                  <span className="text-card/70 text-sm font-body group-hover:text-card transition-colors duration-200">
                    Voir l'étude de cas
                  </span>
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/90 transition-all duration-300">
                    <ArrowRight className="w-4 h-4 text-primary-foreground" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-24">
            <p className="text-foreground font-display font-semibold text-lg mb-2">Aucune étude de cas trouvée</p>
            <p className="text-sm text-muted-foreground font-body mb-4">Essayez un autre filtre pour voir plus de résultats.</p>
            <button onClick={() => setActiveFilter(null)} className="btn-accent text-sm">
              Voir tous les cas
            </button>
          </div>
        )}
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-border py-16">
        <div className="container-ethias text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-3">
            Vous souhaitez obtenir des résultats similaires ?
          </h2>
          <p className="text-muted-foreground font-body mb-8 max-w-xl mx-auto">
            Simulez votre besoin en quelques minutes et recevez des recommandations adaptées.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/configurateur" className="btn-accent" onClick={() => trackEvent('cta_simuler_from_cases_bottom')}>
              Simuler mon besoin <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/solutions" className="btn-outline">
              Explorer les solutions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudies;
