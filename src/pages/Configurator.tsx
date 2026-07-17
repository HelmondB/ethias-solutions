import { useState, useMemo, useCallback } from 'react';
import jsPDF from 'jspdf';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Check, Plus, Minus, FileText, Send, Shield, Users, Building2, AlertTriangle } from 'lucide-react';
import { solutions, sectors, trackEvent, type QuoteRequest } from '@/data/solutions';
import { useBasket } from '@/contexts/BasketContext';
import { Progress } from '@/components/ui/progress';
import { useEmbed } from '@/embed/EmbedContext';
import { onHostMessage, sendToHost } from '@/embed/bridge';
import { useEffect } from 'react';

const STEPS = [
  { label: 'Profil', icon: Building2 },
  { label: 'Risques', icon: AlertTriangle },
  { label: 'Solutions', icon: Shield },
  { label: 'Budget', icon: FileText },
  { label: 'Contact', icon: Send },
];

const tailleOptions = [
  { value: '1-10 employés', label: '1 – 10', sub: 'TPE' },
  { value: '11-50 employés', label: '11 – 50', sub: 'PME' },
  { value: '51-200 employés', label: '51 – 200', sub: 'ETI' },
  { value: '201-500 employés', label: '201 – 500', sub: 'Grande PME' },
  { value: '500+ employés', label: '500+', sub: 'Grand groupe' },
];

const risqueOptions = [
  { id: 'alcool', label: 'Alcool & addictions', icon: '🍷', desc: 'Prévention et dépistage' },
  { id: 'securite', label: 'Sécurité au travail', icon: '🛡️', desc: 'Accidents et risques terrain' },
  { id: 'formation', label: 'Formation & sensibilisation', icon: '📚', desc: 'E-learning et présentiel' },
  { id: 'conformite', label: 'Conformité & incidents', icon: '📋', desc: 'Obligations légales et reporting' },
];

const Configurator = () => {
  const [step, setStepRaw] = useState(0);
  const setStep = (s: number | ((prev: number) => number)) => {
    setStepRaw(s);
    window.scrollTo(0, 0);
  };
  const [taille, setTaille] = useState('');
  const [secteur, setSecteur] = useState('');
  const [employes, setEmployes] = useState('');
  const [risques, setRisques] = useState<string[]>([]);
  const [selectedSolutions, setSelectedSolutions] = useState<string[]>([]);
  const [contactForm, setContactForm] = useState({ nom: '', email: '', telephone: '', entreprise: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const { addItem } = useBasket();
  const { embedded, returnUrl } = useEmbed();

  // When embedded, listen for AEM's host:submitResult to confirm submission.
  useEffect(() => {
    if (!embedded) return;
    return onHostMessage((type) => {
      if (type === 'host:submitResult') setSubmitted(true);
    });
  }, [embedded]);

  useState(() => { trackEvent('simulator_start'); });

  const recommendations = useMemo(() => {
    return solutions
      .map(s => {
        let score = 0;
        if (secteur && s.secteurs.includes(secteur)) score += 30;
        risques.forEach(r => { if (s.problematiques.includes(r)) score += 25; });
        if (taille.includes('500+') && s.format === 'accompagnement') score += 10;
        if (taille.includes('1-10') && s.format === 'e-learning') score += 15;
        if (taille.includes('51-200') && s.format === 'formation') score += 10;
        return { ...s, score: Math.min(score, 100) };
      })
      .filter(s => s.score > 0)
      .sort((a, b) => b.score - a.score);
  }, [secteur, risques, taille]);

  const toggleSolution = (id: string) => {
    setSelectedSolutions(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const selectedDetails = solutions.filter(s => selectedSolutions.includes(s.id));

  const estimatedBudget = useMemo(() => {
    let min = 0, max = 0;
    selectedDetails.forEach(s => {
      const match = s.priceRange.match(/[\d\s]+/g);
      if (match && match.length >= 2) {
        min += parseInt(match[0].replace(/\s/g, ''));
        max += parseInt(match[1].replace(/\s/g, ''));
      }
    });
    return { min, max };
  }, [selectedDetails]);

  const canNext = () => {
    if (step === 0) return taille && secteur;
    if (step === 1) return risques.length > 0;
    if (step === 2) return selectedSolutions.length > 0;
    if (step === 3) return true;
    if (step === 4) return contactForm.nom && contactForm.email;
    return true;
  };

  const handleSubmit = () => {
    const quoteData: QuoteRequest = {
      contactName: contactForm.nom,
      contactEmail: contactForm.email,
      contactPhone: contactForm.telephone,
      companySize: taille,
      sector: secteur,
      employeeCount: employes,
      risks: risques,
      selectedSolutions,
      estimatedBudgetMin: estimatedBudget.min,
      estimatedBudgetMax: estimatedBudget.max,
      message: contactForm.message,
      status: 'new',
    };
    trackEvent('quote_request_submitted', quoteData as unknown as Record<string, unknown>);
    if (embedded) {
      // Relay to AEM/Adobe Forms via postMessage and wait for host:submitResult.
      sendToHost('embed:submitQuote', quoteData, returnUrl ?? '*');
      // Fallback: confirm after 8s if host stays silent.
      window.setTimeout(() => setSubmitted(true), 8000);
    } else {
      setSubmitted(true);
      selectedDetails.forEach(s => addItem(s));
    }
  };

  const handleDownloadPDF = useCallback(() => {
    trackEvent('pdf_quote_downloaded');
    const sectorName = sectors.find(s => s.id === secteur)?.name || secteur;
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();

    // Load and add logo
    const logoImg = new Image();
    logoImg.src = '/src/assets/ethias-logo.svg';

    const addContent = () => {
      let y = 20;

      // Logo
      try {
        doc.addImage(logoImg, 'SVG', 14, y, 48, 12);
        y += 22;
      } catch {
        doc.setFontSize(18);
        doc.setTextColor(255, 111, 13);
        doc.text('ETHIAS', 14, y + 8);
        y += 22;
      }

      // Separator
      doc.setDrawColor(255, 111, 13);
      doc.setLineWidth(0.8);
      doc.line(14, y, pageWidth - 14, y);
      y += 12;

      // Title
      doc.setFontSize(20);
      doc.setTextColor(30, 30, 30);
      doc.text('Récapitulatif de votre demande de devis', 14, y);
      y += 14;

      // Date
      doc.setFontSize(10);
      doc.setTextColor(120, 120, 120);
      doc.text(`Généré le ${new Date().toLocaleDateString('fr-BE')}`, 14, y);
      y += 14;

      // Section helper
      const addSection = (title: string) => {
        doc.setFontSize(13);
        doc.setTextColor(255, 111, 13);
        doc.text(title, 14, y);
        y += 2;
        doc.setDrawColor(230, 230, 230);
        doc.setLineWidth(0.3);
        doc.line(14, y, pageWidth - 14, y);
        y += 8;
        doc.setFontSize(10);
        doc.setTextColor(50, 50, 50);
      };

      const addLine = (label: string, value: string) => {
        doc.setFont('helvetica', 'bold');
        doc.text(`${label} :`, 18, y);
        doc.setFont('helvetica', 'normal');
        doc.text(value, 65, y);
        y += 7;
      };

      // Profil
      addSection('PROFIL');
      addLine('Taille', taille);
      addLine('Secteur', sectorName);
      addLine('Employés', employes || 'Non précisé');
      addLine('Risques', risques.join(', '));
      y += 6;

      // Solutions
      addSection('SOLUTIONS SÉLECTIONNÉES');
      selectedDetails.forEach(s => {
        doc.text(`• ${s.name} — ${s.priceRange} (${s.format})`, 18, y);
        y += 7;
      });
      y += 6;

      // Budget
      addSection('BUDGET ESTIMÉ');
      doc.setFontSize(14);
      doc.setTextColor(30, 30, 30);
      doc.setFont('helvetica', 'bold');
      doc.text(`${estimatedBudget.min.toLocaleString()} – ${estimatedBudget.max.toLocaleString()} €`, 18, y);
      doc.setFont('helvetica', 'normal');
      y += 14;

      // Contact
      doc.setFontSize(10);
      doc.setTextColor(50, 50, 50);
      addSection('CONTACT');
      addLine('Nom', contactForm.nom);
      addLine('Email', contactForm.email);
      addLine('Téléphone', contactForm.telephone || 'Non renseigné');
      addLine('Entreprise', contactForm.entreprise || 'Non renseignée');
      if (contactForm.message) {
        addLine('Message', contactForm.message);
      }
      y += 10;

      // Footer
      doc.setDrawColor(230, 230, 230);
      doc.setLineWidth(0.3);
      doc.line(14, y, pageWidth - 14, y);
      y += 8;
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text('Ce document est un estimatif. Un conseiller Ethias Solutions vous contactera sous 24h.', 14, y);

      doc.save('devis-ethias-solutions.pdf');
    };

    // Try to load logo, fallback if it fails
    logoImg.onload = addContent;
    logoImg.onerror = addContent;
  }, [secteur, taille, employes, risques, selectedDetails, estimatedBudget, contactForm]);

  const progressValue = ((step + 1) / STEPS.length) * 100;

  if (submitted) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center max-w-lg mx-auto px-4">
          <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-success" />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground mb-4">Demande envoyée avec succès !</h1>
          <p className="text-muted-foreground font-body mb-3">
            Votre demande de devis a bien été transmise à notre équipe.
          </p>
          <p className="text-sm text-muted-foreground font-body mb-8">
            Un conseiller Ethias Solutions vous recontactera sous <strong className="text-foreground">24h ouvrées</strong> pour affiner votre proposition.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button onClick={handleDownloadPDF} className="btn-outline text-sm">
              <FileText className="w-4 h-4" /> Télécharger le récapitulatif
            </button>
            <Link to="/solutions" className="btn-primary text-sm">
              Explorer d'autres solutions
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-background">
      {/* Progress header */}
      <div className="bg-card border-b border-border sticky top-16 z-40">
        <div className="container-ethias py-4">
          {/* Step indicators */}
          <div className="flex items-center justify-between mb-3">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="flex items-center gap-2">
                  <button
                    onClick={() => i < step && setStep(i)}
                    disabled={i > step}
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-display font-bold transition-all duration-300 ${
                      i < step ? 'bg-success text-success-foreground cursor-pointer hover:ring-2 hover:ring-success/30' :
                      i === step ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20' :
                      'bg-muted text-muted-foreground'
                    }`}
                  >
                    {i < step ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                  </button>
                  <span className={`hidden sm:block text-sm font-body font-medium transition-colors duration-200 ${
                    i === step ? 'text-foreground' : 'text-muted-foreground'
                  }`}>{s.label}</span>
                  {i < STEPS.length - 1 && <div className={`hidden sm:block w-8 md:w-16 h-0.5 mx-1 transition-colors duration-300 ${i < step ? 'bg-success' : 'bg-border'}`} />}
                </div>
              );
            })}
          </div>
          <Progress value={progressValue} className="h-1.5" />
        </div>
      </div>

      <div className="container-ethias py-12">
        <div className="max-w-2xl mx-auto">
          {/* Step 0: Profil */}
          {step === 0 && (
            <div className="animate-fade-in">
              <div className="mb-10">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">Parlez-nous de votre entreprise</h2>
                <p className="text-muted-foreground font-body">Ces informations nous permettent de personnaliser nos recommandations.</p>
              </div>

              <div className="space-y-8">
                <div>
                  <label className="block font-display font-semibold text-sm text-foreground mb-3">Taille de l'entreprise <span className="text-accent">*</span></label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {tailleOptions.map(t => (
                      <button
                        key={t.value}
                        onClick={() => setTaille(t.value)}
                        className={`p-4 rounded-xl border text-center transition-all duration-200 ${
                          taille === t.value ? 'border-primary bg-primary/5 ring-2 ring-primary/20' : 'border-border hover:border-primary/30 hover:bg-muted/50'
                        }`}
                      >
                        <div className="font-display font-bold text-lg text-foreground">{t.label}</div>
                        <div className="text-xs text-muted-foreground font-body mt-0.5">{t.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-display font-semibold text-sm text-foreground mb-3">Secteur d'activité <span className="text-accent">*</span></label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {sectors.map(s => (
                      <button
                        key={s.id}
                        onClick={() => setSecteur(s.id)}
                        className={`p-4 rounded-xl border text-left transition-all duration-200 flex items-center gap-3 ${
                          secteur === s.id ? 'border-primary bg-primary/5 ring-2 ring-primary/20' : 'border-border hover:border-primary/30 hover:bg-muted/50'
                        }`}
                      >
                        <span className="text-2xl">{s.icon}</span>
                        <div>
                          <div className="font-display font-medium text-sm text-foreground">{s.name}</div>
                          <div className="text-xs text-muted-foreground font-body">{s.description}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-display font-semibold text-sm text-foreground mb-3">
                    Nombre d'employés concernés
                    <span className="text-muted-foreground font-normal ml-1">(facultatif)</span>
                  </label>
                  <input
                    type="number"
                    value={employes}
                    onChange={e => setEmployes(e.target.value)}
                    placeholder="ex: 150"
                    className="w-full px-4 py-3 rounded-xl border border-input bg-card text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring transition-shadow duration-200"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 1: Risques */}
          {step === 1 && (
            <div className="animate-fade-in">
              <div className="mb-10">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">Quels sont vos risques prioritaires ?</h2>
                <p className="text-muted-foreground font-body">Sélectionnez un ou plusieurs domaines. Cela nous aide à cibler les bonnes solutions.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {risqueOptions.map(r => (
                  <button
                    key={r.id}
                    onClick={() => setRisques(prev => prev.includes(r.id) ? prev.filter(x => x !== r.id) : [...prev, r.id])}
                    className={`p-6 rounded-xl border text-left transition-all duration-200 group ${
                      risques.includes(r.id) ? 'border-primary bg-primary/5 ring-2 ring-primary/20' : 'border-border hover:border-primary/30 hover:bg-muted/50'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-3xl">{r.icon}</span>
                      {risques.includes(r.id) && (
                        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                          <Check className="w-3.5 h-3.5 text-primary-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="font-display font-semibold text-foreground mb-1">{r.label}</div>
                    <div className="text-xs text-muted-foreground font-body">{r.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Recommandations */}
          {step === 2 && (
            <div className="animate-fade-in">
              <div className="mb-10">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">Nos recommandations pour vous</h2>
                <p className="text-muted-foreground font-body">
                  {recommendations.length} solution{recommendations.length > 1 ? 's' : ''} correspondent à votre profil.
                  Sélectionnez celles qui vous intéressent.
                </p>
              </div>

              <div className="space-y-4">
                {recommendations.map(r => {
                  const isSelected = selectedSolutions.includes(r.id);
                  return (
                    <div key={r.id} className={`card-ethias p-5 sm:p-6 transition-all duration-300 cursor-pointer ${
                      isSelected ? 'ring-2 ring-primary border-primary shadow-md' : 'hover:border-primary/30'
                    }`} onClick={() => toggleSolution(r.id)}>
                      <div className="flex items-start gap-4">
                        {/* Score badge */}
                        <div className={`w-14 h-14 rounded-xl flex flex-col items-center justify-center flex-shrink-0 transition-colors duration-300 ${
                          r.score >= 70 ? 'bg-success/10 text-success' :
                          r.score >= 40 ? 'bg-accent/10 text-accent' :
                          'bg-muted text-muted-foreground'
                        }`}>
                          <span className="font-display font-bold text-lg leading-none">{r.score}%</span>
                          <span className="text-[10px] font-body">match</span>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <h3 className="font-display font-semibold text-foreground">{r.name}</h3>
                            <span className="badge-format bg-muted text-muted-foreground">{r.format}</span>
                          </div>
                          <p className="text-sm text-muted-foreground font-body mb-2">{r.mainBenefit}</p>
                          <p className="text-xs text-primary font-body font-medium">{r.priceRange}</p>
                        </div>

                        <button
                          onClick={(e) => { e.stopPropagation(); toggleSolution(r.id); }}
                          className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                            isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary'
                          }`}
                        >
                          {isSelected ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                  );
                })}

                {recommendations.length === 0 && (
                  <div className="text-center py-12 text-muted-foreground font-body">
                    <p className="mb-2">Aucune recommandation ne correspond à votre profil.</p>
                    <p className="text-sm">Essayez de modifier vos critères dans les étapes précédentes.</p>
                  </div>
                )}
              </div>

              {selectedSolutions.length > 0 && (
                <div className="mt-6 p-4 bg-primary/5 rounded-xl border border-primary/10">
                  <p className="text-sm text-primary font-body font-medium">
                    ✓ {selectedSolutions.length} solution{selectedSolutions.length > 1 ? 's' : ''} sélectionnée{selectedSolutions.length > 1 ? 's' : ''}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Budget */}
          {step === 3 && (
            <div className="animate-fade-in">
              <div className="mb-10">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">Estimation budgétaire</h2>
                <p className="text-muted-foreground font-body">Voici le récapitulatif de votre pack personnalisé. Vous pouvez encore ajuster.</p>
              </div>

              <div className="card-ethias p-6 mb-6">
                <h3 className="font-display font-semibold text-foreground mb-5">Votre pack sur mesure</h3>
                <div className="space-y-0">
                  {selectedDetails.map((s, i) => (
                    <div key={s.id} className={`flex items-center justify-between py-4 ${i < selectedDetails.length - 1 ? 'border-b border-border' : ''}`}>
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex-shrink-0" />
                        <div className="min-w-0">
                          <div className="font-body font-medium text-foreground text-sm truncate">{s.name}</div>
                          <div className="text-xs text-muted-foreground font-body">{s.format}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <span className="text-sm font-display font-semibold text-foreground">{s.priceRange}</span>
                        <button onClick={() => toggleSolution(s.id)} className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all duration-200">
                          <Minus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card-ethias p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground font-body mb-1">Budget estimé</div>
                    <div className="font-display text-3xl font-bold text-primary">
                      {estimatedBudget.min.toLocaleString()} – {estimatedBudget.max.toLocaleString()} €
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground font-body">par mois ou par projet*</div>
                    <div className="text-xs text-muted-foreground font-body mt-1">*Tarif indicatif, devis sur demande</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Conversion */}
          {step === 4 && (
            <div className="animate-fade-in">
              <div className="mb-10">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">Dernière étape : vos coordonnées</h2>
                <p className="text-muted-foreground font-body">Remplissez ce formulaire pour recevoir votre proposition personnalisée sous 24h.</p>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-display font-semibold text-foreground mb-1.5">Nom complet <span className="text-accent">*</span></label>
                    <input
                      type="text"
                      value={contactForm.nom}
                      onChange={e => setContactForm(p => ({ ...p, nom: e.target.value }))}
                      placeholder="Jean Dupont"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-card text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring transition-shadow duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-display font-semibold text-foreground mb-1.5">Entreprise</label>
                    <input
                      type="text"
                      value={contactForm.entreprise}
                      onChange={e => setContactForm(p => ({ ...p, entreprise: e.target.value }))}
                      placeholder="Nom de l'entreprise"
                      className="w-full px-4 py-3 rounded-xl border border-input bg-card text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring transition-shadow duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-display font-semibold text-foreground mb-1.5">Email professionnel <span className="text-accent">*</span></label>
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={e => setContactForm(p => ({ ...p, email: e.target.value }))}
                    placeholder="jean.dupont@entreprise.com"
                    className="w-full px-4 py-3 rounded-xl border border-input bg-card text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring transition-shadow duration-200"
                  />
                </div>

                <div>
                  <label className="block text-sm font-display font-semibold text-foreground mb-1.5">Téléphone</label>
                  <input
                    type="tel"
                    value={contactForm.telephone}
                    onChange={e => setContactForm(p => ({ ...p, telephone: e.target.value }))}
                    placeholder="+32 (0)4 XX XX XX"
                    className="w-full px-4 py-3 rounded-xl border border-input bg-card text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring transition-shadow duration-200"
                  />
                </div>

                <div>
                  <label className="block text-sm font-display font-semibold text-foreground mb-1.5">Message ou précisions</label>
                  <textarea
                    value={contactForm.message}
                    onChange={e => setContactForm(p => ({ ...p, message: e.target.value }))}
                    rows={3}
                    placeholder="Décrivez votre contexte ou vos attentes spécifiques..."
                    className="w-full px-4 py-3 rounded-xl border border-input bg-card text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring resize-none transition-shadow duration-200"
                  />
                </div>
              </div>

              {/* Summary sidebar */}
              <div className="card-ethias p-5 mt-8 bg-muted/50 border-border">
                <h4 className="font-display font-semibold text-sm text-foreground mb-3">📋 Récapitulatif de votre demande</h4>
                <div className="space-y-2 text-sm font-body">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Profil</span>
                    <span className="text-foreground font-medium">{taille} — {sectors.find(s => s.id === secteur)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Solutions</span>
                    <span className="text-foreground font-medium">{selectedDetails.length} sélectionnée{selectedDetails.length > 1 ? 's' : ''}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Budget estimé</span>
                    <span className="text-primary font-display font-bold">{estimatedBudget.min.toLocaleString()} – {estimatedBudget.max.toLocaleString()} €</span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-border">
                  <ul className="text-xs text-muted-foreground font-body space-y-1">
                    {selectedDetails.map(s => <li key={s.id}>• {s.name} ({s.priceRange})</li>)}
                  </ul>
                </div>
              </div>

              <p className="text-xs text-muted-foreground font-body mt-4">
                En soumettant ce formulaire, vous acceptez d'être contacté par l'équipe Ethias Solutions. Vos données sont traitées conformément à notre politique de confidentialité.
              </p>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-10 pt-6 border-t border-border">
            {step > 0 ? (
              <button onClick={() => setStep(step - 1)} className="btn-outline text-sm py-2.5">
                <ArrowLeft className="w-4 h-4" /> Précédent
              </button>
            ) : (
              <Link to="/" className="text-sm text-muted-foreground font-body hover:text-foreground transition-colors">
                ← Retour à l'accueil
              </Link>
            )}

            {step < STEPS.length - 1 ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={!canNext()}
                className={`btn-accent text-sm py-2.5 transition-all duration-200 ${!canNext() ? 'opacity-40 cursor-not-allowed' : ''}`}
              >
                Suivant <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!canNext()}
                className={`btn-accent text-sm py-2.5 transition-all duration-200 ${!canNext() ? 'opacity-40 cursor-not-allowed' : ''}`}
              >
                <Send className="w-4 h-4" /> Envoyer ma demande
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Configurator;
