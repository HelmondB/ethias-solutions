import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { trackEvent } from '@/data/solutions';

const steps = [
  { num: '01', title: 'J\'identifie mon besoin', desc: 'Répondez à quelques questions simples sur votre contexte et vos risques prioritaires.' },
  { num: '02', title: 'Je découvre les solutions', desc: 'Recevez des recommandations personnalisées avec un score de pertinence pour chaque solution.' },
  { num: '03', title: 'Je configure et reçois une proposition', desc: 'Ajustez votre pack, estimez le budget et recevez un devis adapté sous 24h.' },
];

export const HowItWorks = () => (
  <section className="section-padding bg-muted/50">
    <div className="container-ethias">
      <div className="text-center mb-14">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
          Comment ça marche ?
        </h2>
        <p className="text-muted-foreground text-lg font-body">Un parcours simple en 3 étapes pour construire votre solution.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        {steps.map((step, i) => (
          <div key={step.num} className="relative text-center group">
            <div className="text-7xl font-display font-bold text-primary/10 mb-4 group-hover:text-primary/20 transition-colors duration-300">{step.num}</div>
            <h3 className="font-display font-semibold text-lg text-foreground mb-3">{step.title}</h3>
            <p className="text-sm text-muted-foreground font-body leading-relaxed">{step.desc}</p>
            {i < steps.length - 1 && (
              <div className="hidden md:block absolute top-10 -right-6 lg:-right-8 w-12 lg:w-16 h-0.5 bg-border" />
            )}
          </div>
        ))}
      </div>

      <div className="text-center mt-14">
        <Link to="/configurateur" className="btn-accent text-base py-3.5 px-8" onClick={() => trackEvent('how_it_works_cta')}>
          Lancer le simulateur
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  </section>
);
