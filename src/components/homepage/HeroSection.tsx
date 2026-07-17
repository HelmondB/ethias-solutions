import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Play } from 'lucide-react';
import { keyStats, trackEvent } from '@/data/solutions';

export const HeroSection = () => (
  <section className="relative min-h-[92vh] flex items-center overflow-hidden">
    {/* Layered background */}
    <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-background to-accent/5" />
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl animate-pulse" />
      <div className="absolute bottom-20 -left-20 w-96 h-96 rounded-full bg-accent/5 blur-3xl" />
      <div className="absolute top-1/2 right-1/4 w-64 h-64 rounded-full bg-success/3 blur-3xl" />
    </div>

    <div className="container-ethias relative z-10 pt-28 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-medium px-4 py-1.5 rounded-full mb-6 animate-fade-in">
            <Shield className="w-4 h-4" />
            Prévention des risques professionnels
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-foreground leading-[1.1] mb-6 animate-fade-in" style={{ animationDelay: '100ms' }}>
            Anticiper les risques.{' '}
            <span className="text-primary">Protéger vos équipes.</span>{' '}
            Simplifier vos décisions.
          </h1>

          <p className="text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed font-body animate-fade-in" style={{ animationDelay: '200ms' }}>
            Ethias Solutions vous accompagne avec des solutions concrètes de prévention : bornes éthylotest, formations immersives, outils digitaux et conseil expert.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: '300ms' }}>
            <Link
              to="/solutions"
              className="btn-primary text-base py-3.5 px-8"
              onClick={() => trackEvent('hero_cta_decouvrir')}
            >
              Découvrir les solutions
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/configurateur"
              className="btn-outline text-base py-3.5 px-8"
              onClick={() => trackEvent('hero_cta_simuler')}
            >
              Simuler mon besoin
            </Link>
          </div>
        </div>

        {/* Hero visual — video placeholder */}
        <div className="hidden lg:block animate-fade-in" style={{ animationDelay: '400ms' }}>
          <div className="relative">
            <div className="aspect-video rounded-2xl overflow-hidden border border-border shadow-2xl shadow-primary/10">
              <iframe
                src="https://player.vimeo.com/video/1164673001?h=f1d5ca66f3&title=0&byline=0&portrait=0"
                className="w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title="Ethias Solutions - Prévention des risques"
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -left-6 bg-card rounded-xl border border-border p-4 shadow-xl animate-slide-in-right">
              <div className="text-2xl font-display font-bold text-success">-65%</div>
              <div className="text-xs text-muted-foreground font-body">d'incidents en moyenne</div>
            </div>
            <div className="absolute -top-4 -right-4 bg-card rounded-xl border border-border p-4 shadow-xl animate-slide-in-right" style={{ animationDelay: '500ms' }}>
              <div className="text-2xl font-display font-bold text-primary">850+</div>
              <div className="text-xs text-muted-foreground font-body">entreprises accompagnées</div>
            </div>
          </div>
        </div>
      </div>

      {/* Key stats bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 pt-10 border-t border-border/50 animate-fade-in" style={{ animationDelay: '500ms' }}>
        {keyStats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="font-display text-2xl sm:text-3xl font-bold text-primary">{stat.value}</div>
            <div className="text-sm text-muted-foreground font-body mt-1">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
