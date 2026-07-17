import { Link } from 'react-router-dom';
import { ArrowRight, Shield, CheckCircle } from 'lucide-react';

export const FinalCTA = () => (
  <section className="section-padding bg-primary relative overflow-hidden">
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-primary-foreground/5 blur-3xl" />
      <div className="absolute bottom-10 -left-10 w-64 h-64 rounded-full bg-primary-foreground/5 blur-3xl" />
    </div>

    <div className="container-ethias text-center relative z-10">
      <Shield className="w-12 h-12 text-primary-foreground/30 mx-auto mb-6" />
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
        Prêt à construire votre solution ?
      </h2>
      <p className="text-primary-foreground/80 text-lg mb-6 max-w-xl mx-auto font-body">
        Simulez votre besoin en quelques minutes et recevez une proposition adaptée à votre contexte.
      </p>

      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {['Sans engagement', 'Réponse sous 24h', 'Devis personnalisé'].map(item => (
          <div key={item} className="flex items-center gap-2 text-primary-foreground/70 text-sm font-body">
            <CheckCircle className="w-4 h-4" />
            {item}
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link to="/configurateur" className="btn-accent text-base py-3.5 px-8 shadow-lg">
          Construire ma solution
          <ArrowRight className="w-5 h-5" />
        </Link>
        <Link to="/solutions" className="inline-flex items-center gap-2 bg-primary-foreground/10 text-primary-foreground font-semibold px-6 py-3.5 rounded-lg hover:bg-primary-foreground/20 transition-all duration-200 border border-primary-foreground/20">
          Contacter un expert
        </Link>
      </div>
    </div>
  </section>
);
