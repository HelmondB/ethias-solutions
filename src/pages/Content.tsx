import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { contentItems, trackEvent } from '@/data/solutions';
import { Play, BookOpen, Video, ExternalLink, ArrowRight } from 'lucide-react';

const typeIcons: Record<string, React.ElementType> = { 'vidéo': Play, 'webinaire': Video, 'article': BookOpen };
const typeColors: Record<string, string> = {
  'vidéo': 'bg-primary/10 text-primary',
  'webinaire': 'bg-accent/10 text-accent',
  'article': 'bg-success/10 text-success',
};
const themes = ['alcool', 'securite', 'formation'];
const types = ['vidéo', 'webinaire', 'article'];
const niveaux = ['débutant', 'intermédiaire', 'avancé'];

const Content = () => {
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedNiveau, setSelectedNiveau] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return contentItems.filter(c => {
      if (selectedTheme && c.theme !== selectedTheme) return false;
      if (selectedType && c.type !== selectedType) return false;
      if (selectedNiveau && c.niveau !== selectedNiveau) return false;
      return true;
    });
  }, [selectedTheme, selectedType, selectedNiveau]);

  return (
    <div className="min-h-screen pt-20">
      <section className="bg-gradient-to-br from-primary/5 via-background to-accent/3 py-14">
        <div className="container-ethias">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">Centre de ressources</h1>
          <p className="text-muted-foreground text-lg font-body max-w-2xl mb-6">
            Vidéos, webinaires et articles pour comprendre les enjeux de prévention et faire les bons choix pour votre entreprise.
          </p>
          <Link to="/configurateur" className="btn-accent text-sm py-2.5">
            <ArrowRight className="w-4 h-4" /> Besoin d'un accompagnement ?
          </Link>
        </div>
      </section>

      <div className="container-ethias py-8">
        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          <span className="text-sm font-display font-semibold text-foreground mr-2 self-center">Filtrer :</span>
          {types.map(t => (
            <button
              key={t}
              onClick={() => setSelectedType(selectedType === t ? null : t)}
              className={`badge-format text-sm transition-all duration-200 ${selectedType === t ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
            >
              {t}
            </button>
          ))}
          <div className="w-px bg-border mx-1 self-stretch" />
          {themes.map(t => (
            <button
              key={t}
              onClick={() => setSelectedTheme(selectedTheme === t ? null : t)}
              className={`badge-format text-sm transition-all duration-200 ${selectedTheme === t ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
            >
              {t}
            </button>
          ))}
          <div className="w-px bg-border mx-1 self-stretch" />
          {niveaux.map(n => (
            <button
              key={n}
              onClick={() => setSelectedNiveau(selectedNiveau === n ? null : n)}
              className={`badge-format text-sm transition-all duration-200 ${selectedNiveau === n ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
            >
              {n}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(item => {
            const Icon = typeIcons[item.type] || BookOpen;
            return (
              <div key={item.id} className="card-ethias overflow-hidden group cursor-pointer hover-lift" onClick={() => trackEvent('content_clicked', { id: item.id })}>
                <div className="aspect-video bg-gradient-to-br from-primary/5 to-accent/5 relative flex items-center justify-center">
                  {(item.type === 'vidéo' || item.type === 'webinaire') && (
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 group-hover:scale-110 transition-all duration-300">
                      <Play className="w-5 h-5 text-primary ml-0.5" />
                    </div>
                  )}
                  {item.duration && (
                    <span className="absolute bottom-2 right-2 bg-foreground/80 text-primary-foreground text-xs px-2 py-1 rounded font-body">{item.duration}</span>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`badge-format ${typeColors[item.type]}`}>{item.type}</span>
                    <span className="badge-format bg-muted text-muted-foreground">{item.niveau}</span>
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-200 leading-snug">{item.title}</h3>
                  <p className="text-sm text-muted-foreground font-body mb-4 leading-relaxed">{item.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-primary flex items-center gap-1.5 font-body group-hover:gap-2 transition-all duration-200">
                      {item.type === 'article' ? 'Lire l\'article' : 'Regarder'} <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-xs text-muted-foreground font-body">{new Date(item.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-foreground font-display font-semibold mb-2">Aucun contenu trouvé</p>
            <p className="text-sm text-muted-foreground font-body">Essayez d'autres filtres pour découvrir nos ressources.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Content;
