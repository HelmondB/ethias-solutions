import { useEffect, useRef, useState } from 'react';

type LogEntry = { time: string; type: string; payload: unknown };

const MODULES = [
  { id: 'configurateur', label: 'Configurateur', path: '/embed/configurateur' },
  { id: 'solutions', label: 'Catalogue solutions', path: '/embed/solutions' },
  { id: 'solution', label: 'Fiche solution', path: '/embed/solutions/borne-ethylotest' },
  { id: 'panier', label: 'Panier', path: '/embed/panier' },
];

const EmbedDemo = () => {
  const [active, setActive] = useState(MODULES[0]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      const d = e.data;
      if (!d || d.source !== 'ethias-embed') return;
      setLogs(l => [{ time: new Date().toLocaleTimeString(), type: d.type, payload: d.payload }, ...l].slice(0, 30));
      if (d.type === 'embed:resize' && iframeRef.current && d.payload?.height) {
        iframeRef.current.style.height = `${d.payload.height + 16}px`;
      }
      if (d.type === 'embed:submitQuote') {
        // Simulate AEM/Adobe Forms acknowledging the submission
        iframeRef.current?.contentWindow?.postMessage(
          { source: 'ethias-host', type: 'host:submitResult', payload: { ok: true } },
          '*',
        );
      }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-16 bg-muted/30">
      <div className="container-ethias">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold mb-2">Démo d'intégration AEM</h1>
          <p className="text-muted-foreground font-body">
            Aperçu des modules embarquables. Côté AEM, ces vues sont insérées via iframe ou via le Web Component <code className="text-primary">&lt;ethias-embed&gt;</code>.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {MODULES.map(m => (
            <button
              key={m.id}
              onClick={() => { setActive(m); setLogs([]); }}
              className={`px-4 py-2 rounded-lg text-sm font-body border transition ${
                active.id === m.id ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border hover:border-primary/40'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-card border border-border rounded-xl overflow-hidden shadow-sm">
            <div className="px-4 py-2 border-b border-border bg-muted/50 text-xs font-mono text-muted-foreground">
              {active.path}
            </div>
            <iframe
              ref={iframeRef}
              src={active.path}
              className="w-full block"
              style={{ height: 800, border: 0 }}
              title={active.label}
            />
          </div>

          <div className="bg-card border border-border rounded-xl p-4 shadow-sm">
            <h3 className="font-display font-semibold mb-3">postMessage reçus</h3>
            <div className="space-y-2 max-h-[800px] overflow-auto">
              {logs.length === 0 && <p className="text-xs text-muted-foreground font-body">En attente d'évènements…</p>}
              {logs.map((l, i) => (
                <div key={i} className="text-xs border border-border rounded-lg p-2 bg-muted/40">
                  <div className="flex justify-between mb-1">
                    <span className="font-mono text-primary">{l.type}</span>
                    <span className="text-muted-foreground">{l.time}</span>
                  </div>
                  {l.payload != null && (
                    <pre className="whitespace-pre-wrap break-all text-muted-foreground">{JSON.stringify(l.payload)}</pre>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmbedDemo;
