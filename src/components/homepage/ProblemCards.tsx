import { Link } from 'react-router-dom';
import { ChevronRight, Shield, AlertTriangle, GraduationCap, ClipboardList, Wrench } from 'lucide-react';

const problemCards = [
  { icon: Shield, title: 'Sécurité au travail', desc: 'Protégez vos équipes avec des solutions concrètes et mesurables.', link: '/solutions?problematique=securite' },
  { icon: AlertTriangle, title: 'Prévention alcool & risques', desc: 'Dépistage, sensibilisation et accompagnement sur mesure.', link: '/solutions?problematique=alcool' },
  { icon: GraduationCap, title: 'Formation & e-learning', desc: 'Formations immersives et digitales pour ancrer les bons réflexes.', link: '/solutions?problematique=formation' },
  { icon: ClipboardList, title: 'Gestion des incidents', desc: 'Déclarez, analysez et prévenez les incidents efficacement.', link: '/solutions?problematique=conformite' },
  { icon: Wrench, title: 'Solutions sur mesure', desc: 'Un accompagnement personnalisé adapté à votre contexte.', link: '/configurateur' },
];

export const ProblemCards = () => (
  <section className="section-padding bg-background">
    <div className="container-ethias">
      <div className="text-center mb-14">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
          Quelle est votre problématique ?
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-body">
          Naviguez par besoin pour trouver la solution adaptée à votre contexte.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {problemCards.map((card, i) => (
          <Link
            key={card.title}
            to={card.link}
            className="group card-ethias p-7 hover:border-primary/30 hover-lift"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
              <card.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
            </div>
            <h3 className="font-display font-semibold text-lg text-foreground mb-2">{card.title}</h3>
            <p className="text-sm text-muted-foreground mb-5 font-body leading-relaxed">{card.desc}</p>
            <span className="text-sm font-medium text-primary flex items-center gap-1 group-hover:gap-2.5 transition-all duration-300">
              Voir les solutions <ChevronRight className="w-4 h-4" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);
