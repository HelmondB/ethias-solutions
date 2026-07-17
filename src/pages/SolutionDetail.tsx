import { useParams, Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Play, Plus, Check, ChevronRight, Shield, Clock, Users } from 'lucide-react';
import { solutions, testimonials, trackEvent } from '@/data/solutions';
import { useBasket } from '@/contexts/BasketContext';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const SolutionDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const solution = solutions.find(s => s.slug === slug);
  const { addItem, isInBasket } = useBasket();

  if (!solution) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-muted-foreground" />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground mb-3">Solution non trouvée</h1>
          <p className="text-muted-foreground font-body mb-6">Cette solution n'existe pas ou a été déplacée.</p>
          <Link to="/solutions" className="btn-primary">Retour au catalogue</Link>
        </div>
      </div>
    );
  }

  const related = solutions.filter(s => s.id !== solution.id && s.problematiques.some(p => solution.problematiques.includes(p))).slice(0, 3);
  const inBasket = isInBasket(solution.id);
  const relatedTestimonial = testimonials.find(t =>
    solution.caseStudy?.client && t.company === solution.caseStudy.client
  );

  return (
    <div className="min-h-screen pt-20">
      {/* Breadcrumb */}
      <div className="bg-muted/50 border-b border-border">
        <div className="container-ethias py-3 flex items-center gap-2 text-sm text-muted-foreground font-body">
          <Link to="/" className="hover:text-foreground transition-colors">Accueil</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/solutions" className="hover:text-foreground transition-colors">Solutions</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground font-medium truncate">{solution.name}</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-14 bg-background">
        <div className="container-ethias grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="flex items-center gap-2 mb-5">
              <span className="badge-format bg-primary/10 text-primary">{solution.format}</span>
              <span className="badge-format bg-muted text-muted-foreground">Risque {solution.niveauRisque}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-5">{solution.name}</h1>
            <p className="text-lg text-muted-foreground font-body mb-4 leading-relaxed">{solution.longDescription}</p>
            <p className="text-sm text-primary font-body font-medium mb-8">💰 À partir de {solution.priceRange}</p>

            <div className="flex gap-3 flex-wrap">
              <button
                onClick={() => { addItem(solution); trackEvent('solution_added_detail', { id: solution.id }); }}
                disabled={inBasket}
                className={`inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-lg transition-all duration-200 shadow-sm ${
                  inBasket ? 'bg-success/10 text-success' : 'bg-accent text-accent-foreground hover:opacity-90 hover:shadow-md'
                }`}
              >
                {inBasket ? <><Check className="w-5 h-5" /> Dans votre pack</> : <><Plus className="w-5 h-5" /> Ajouter à mon pack</>}
              </button>
              <Link to="/configurateur" className="btn-outline">Simuler mon besoin</Link>
            </div>
          </div>
          <div className="aspect-video rounded-2xl overflow-hidden border border-border shadow-xl">
            <iframe
              src="https://player.vimeo.com/video/1169999509?h=dd519ac1f5&title=0&byline=0&portrait=0"
              className="w-full h-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title={solution.name}
            />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-muted/50">
        <div className="container-ethias">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-10 text-center">Pourquoi ça marche</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {solution.benefits.map((b, i) => (
              <div key={i} className="card-ethias p-7 text-center hover-lift">
                <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-6 h-6 text-success" />
                </div>
                <p className="font-body text-foreground font-medium">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation steps */}
      {solution.implementationSteps && (
        <section className="section-padding bg-background">
          <div className="container-ethias max-w-3xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-10 text-center">Mise en œuvre</h2>
            <div className="space-y-6">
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
          </div>
        </section>
      )}

      {/* Case Study */}
      {solution.caseStudy && (
        <section className="section-padding bg-muted/50">
          <div className="container-ethias">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-10 text-center">Cas concret</h2>
            <div className="card-ethias p-8 lg:p-10 max-w-4xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <div className="text-sm font-medium text-primary font-body mb-3 flex items-center gap-2">
                    <Users className="w-4 h-4" /> {solution.caseStudy.client}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">Le défi</h3>
                  <p className="text-muted-foreground font-body mb-6 leading-relaxed">{solution.caseStudy.challenge}</p>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">Le résultat</h3>
                  <p className="text-foreground font-body font-medium">{solution.caseStudy.result}</p>
                </div>
                <div className="flex flex-col justify-center gap-4">
                  {solution.caseStudy.metrics.map(m => (
                    <div key={m} className="bg-success/10 text-success px-5 py-3 rounded-xl font-display font-bold text-lg text-center">{m}</div>
                  ))}
                  {relatedTestimonial && (
                    <div className="mt-4 p-4 bg-muted/50 rounded-xl border border-border">
                      <p className="text-sm text-foreground font-body italic mb-2">« {relatedTestimonial.quote.slice(0, 100)}... »</p>
                      <p className="text-xs text-muted-foreground font-body">— {relatedTestimonial.author}, {relatedTestimonial.role}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {solution.faq.length > 0 && (
        <section className="section-padding bg-background">
          <div className="container-ethias max-w-3xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-10 text-center">Questions fréquentes</h2>
            <Accordion type="single" collapsible className="space-y-3">
              {solution.faq.map((f, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="card-ethias px-6">
                  <AccordionTrigger className="font-display font-semibold text-foreground text-left py-5">{f.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground font-body pb-5 leading-relaxed">{f.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      )}

      {/* CTA band */}
      <section className="py-12 bg-primary">
        <div className="container-ethias flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-xl font-bold text-primary-foreground mb-1">Intéressé par {solution.name} ?</h3>
            <p className="text-primary-foreground/70 font-body text-sm">Configurez votre pack et recevez un devis adapté sous 24h.</p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <button
              onClick={() => { addItem(solution); trackEvent('solution_added_cta_band', { id: solution.id }); }}
              disabled={inBasket}
              className={`inline-flex items-center gap-2 font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 text-sm ${
                inBasket ? 'bg-primary-foreground/10 text-primary-foreground/70' : 'bg-accent text-accent-foreground hover:opacity-90'
              }`}
            >
              {inBasket ? <><Check className="w-4 h-4" /> Ajouté</> : <><Plus className="w-4 h-4" /> Ajouter</>}
            </button>
            <Link to="/configurateur" className="inline-flex items-center gap-2 bg-primary-foreground/10 text-primary-foreground font-semibold px-5 py-2.5 rounded-lg hover:bg-primary-foreground/20 transition-all duration-200 text-sm border border-primary-foreground/20">
              Simuler mon besoin
            </Link>
          </div>
        </div>
      </section>

      {/* Related Solutions */}
      {related.length > 0 && (
        <section className="section-padding bg-background">
          <div className="container-ethias">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-10 text-center">Solutions complémentaires</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map(s => (
                <Link key={s.id} to={`/solutions/${s.slug}`} className="card-ethias p-6 hover:border-primary/30 hover-lift">
                  <span className="badge-format bg-primary/10 text-primary mb-3 inline-block">{s.format}</span>
                  <h3 className="font-display font-semibold text-foreground mb-2">{s.name}</h3>
                  <p className="text-sm text-muted-foreground font-body mb-3">{s.mainBenefit}</p>
                  <span className="text-xs text-primary font-body font-medium">{s.priceRange}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default SolutionDetail;
