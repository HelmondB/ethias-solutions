import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Filter, Plus, Check, ArrowRight, X } from 'lucide-react';
import { solutions, sectors, problematiques, trackEvent } from '@/data/solutions';
import { useBasket } from '@/contexts/BasketContext';

const formats = ['vidéo', 'borne', 'formation', 'e-learning', 'accompagnement', 'audit'];
const niveaux = ['faible', 'moyen', 'élevé'];

const formatColors: Record<string, string> = {
  'vidéo': 'bg-primary/10 text-primary',
  'borne': 'bg-accent/10 text-accent',
  'formation': 'bg-success/10 text-success',
  'e-learning': 'bg-primary/15 text-primary',
  'accompagnement': 'bg-success/15 text-success',
  'audit': 'bg-muted text-muted-foreground',
};

const Solutions = () => {
  const [searchParams] = useSearchParams();
  const initialProblematique = searchParams.get('problematique');
  const [search, setSearch] = useState('');
  const [selectedSecteur, setSelectedSecteur] = useState<string | null>(null);
  const [selectedProblematique, setSelectedProblematique] = useState<string | null>(initialProblematique);
  const [selectedFormat, setSelectedFormat] = useState<string | null>(null);
  const [selectedNiveau, setSelectedNiveau] = useState<string | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { addItem, isInBasket } = useBasket();

  const filtered = useMemo(() => {
    return solutions.filter(s => {
      if (search && !s.name.toLowerCase().includes(search.toLowerCase()) && !s.problemSolved.toLowerCase().includes(search.toLowerCase())) return false;
      if (selectedSecteur && !s.secteurs.includes(selectedSecteur)) return false;
      if (selectedProblematique && !s.problematiques.includes(selectedProblematique)) return false;
      if (selectedFormat && s.format !== selectedFormat) return false;
      if (selectedNiveau && s.niveauRisque !== selectedNiveau) return false;
      return true;
    });
  }, [search, selectedSecteur, selectedProblematique, selectedFormat, selectedNiveau]);

  const clearFilters = () => {
    setSelectedSecteur(null);
    setSelectedProblematique(null);
    setSelectedFormat(null);
    setSelectedNiveau(null);
    setSearch('');
  };

  const hasFilters = selectedSecteur || selectedProblematique || selectedFormat || selectedNiveau || search;
  const activeFilterCount = [selectedSecteur, selectedProblematique, selectedFormat, selectedNiveau].filter(Boolean).length;

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-accent/3 py-14">
        <div className="container-ethias">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">
            Catalogue de solutions
          </h1>
          <p className="text-muted-foreground text-lg font-body max-w-2xl mb-6">
            Explorez nos {solutions.length} solutions de prévention par secteur, problématique ou format. Ajoutez-les à votre pack pour recevoir un devis.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/configurateur" className="btn-accent text-sm py-2.5">
              <ArrowRight className="w-4 h-4" /> Simuler mon besoin
            </Link>
          </div>
        </div>
      </section>

      <div className="container-ethias py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile filter toggle */}
          <div className="lg:hidden">
            <button
              className="flex items-center gap-2 text-sm font-medium text-primary bg-primary/5 px-4 py-2.5 rounded-lg w-full justify-center"
              onClick={() => setFiltersOpen(!filtersOpen)}
            >
              <Filter className="w-4 h-4" />
              {filtersOpen ? 'Masquer les filtres' : `Filtrer${activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}`}
            </button>
          </div>

          {/* Sidebar Filters */}
          <aside className={`lg:w-64 flex-shrink-0 ${filtersOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="sticky top-24 space-y-6">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Rechercher une solution..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-input bg-card text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring transition-shadow duration-200"
                />
              </div>

              {/* Secteur */}
              <div>
                <h3 className="font-display font-semibold text-sm text-foreground mb-3">Secteur d'activité</h3>
                <div className="space-y-1">
                  {sectors.map(s => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedSecteur(selectedSecteur === s.id ? null : s.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-body transition-all duration-200 ${
                        selectedSecteur === s.id ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      }`}
                    >
                      {s.icon} {s.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Problématique */}
              <div>
                <h3 className="font-display font-semibold text-sm text-foreground mb-3">Problématique</h3>
                <div className="space-y-1">
                  {problematiques.map(p => (
                    <button
                      key={p.id}
                      onClick={() => setSelectedProblematique(selectedProblematique === p.id ? null : p.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-body transition-all duration-200 ${
                        selectedProblematique === p.id ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      }`}
                    >
                      {p.icon} {p.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Format */}
              <div>
                <h3 className="font-display font-semibold text-sm text-foreground mb-3">Format</h3>
                <div className="flex flex-wrap gap-2">
                  {formats.map(f => (
                    <button
                      key={f}
                      onClick={() => setSelectedFormat(selectedFormat === f ? null : f)}
                      className={`badge-format transition-all duration-200 ${
                        selectedFormat === f ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Niveau */}
              <div>
                <h3 className="font-display font-semibold text-sm text-foreground mb-3">Niveau de risque</h3>
                <div className="flex flex-wrap gap-2">
                  {niveaux.map(n => (
                    <button
                      key={n}
                      onClick={() => setSelectedNiveau(selectedNiveau === n ? null : n)}
                      className={`badge-format transition-all duration-200 ${
                        selectedNiveau === n ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              {hasFilters && (
                <button onClick={clearFilters} className="flex items-center gap-1.5 text-sm text-primary font-medium hover:underline font-body">
                  <X className="w-3.5 h-3.5" /> Effacer tous les filtres
                </button>
              )}
            </div>
          </aside>

          {/* Solutions Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground font-body">
                {filtered.length} solution{filtered.length > 1 ? 's' : ''} trouvée{filtered.length > 1 ? 's' : ''}
                {hasFilters && <span className="ml-1">avec vos filtres</span>}
              </p>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-foreground font-display font-semibold mb-2">Aucune solution trouvée</p>
                <p className="text-sm text-muted-foreground font-body mb-6">Essayez de modifier vos critères de recherche ou de réinitialiser les filtres.</p>
                <button onClick={clearFilters} className="btn-outline text-sm">Réinitialiser les filtres</button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map(s => {
                  const inBasket = isInBasket(s.id);
                  return (
                    <div key={s.id} className="card-ethias overflow-hidden flex flex-col hover-lift">
                      <div className="aspect-video relative overflow-hidden">
                        <img src={s.imageUrl} alt={s.name} loading="lazy" className="w-full h-full object-cover" />
                        <span className={`absolute top-3 left-3 badge-format ${formatColors[s.format] || 'bg-muted text-muted-foreground'}`}>
                          {s.format}
                        </span>
                        {s.niveauRisque === 'élevé' && (
                          <span className="absolute top-3 right-3 badge-format bg-destructive/10 text-destructive">risque élevé</span>
                        )}
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <h3 className="font-display font-semibold text-foreground mb-1.5">{s.name}</h3>
                        <p className="text-xs text-primary font-medium mb-1.5 font-body">{s.problemSolved}</p>
                        <p className="text-sm text-muted-foreground font-body mb-2 flex-1 leading-relaxed">{s.mainBenefit}</p>
                        <p className="text-xs text-muted-foreground font-body mb-4">{s.priceRange}</p>
                        <div className="flex gap-2">
                          <Link
                            to={`/solutions/${s.slug}`}
                            className="flex-1 text-center text-sm font-medium py-2.5 px-3 rounded-lg border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                          >
                            Comprendre
                          </Link>
                          <button
                            onClick={() => { addItem(s); trackEvent('solution_added_to_basket', { id: s.id }); }}
                            disabled={inBasket}
                            className={`flex-1 text-sm font-medium py-2.5 px-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-1.5 ${
                              inBasket
                                ? 'bg-success/10 text-success cursor-default'
                                : 'bg-accent text-accent-foreground hover:opacity-90 hover:shadow-md'
                            }`}
                          >
                            {inBasket ? <><Check className="w-4 h-4" /> Ajouté</> : <><Plus className="w-4 h-4" /> Ajouter</>}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Solutions;
