import { useEffect, useMemo } from 'react';
import { Outlet, useLocation, useSearchParams } from 'react-router-dom';
import { EmbedProvider, EmbedConfig } from '@/embed/EmbedContext';
import { onHostMessage, sendToHost, startResizeReporter } from '@/embed/bridge';
import '@/styles/ethias-tokens.css';

/**
 * Wrapper applied to every /embed/* route. Hides the global Header/Footer
 * (handled in App.tsx), applies the ethias.be token override, and wires up
 * the postMessage bridge for AEM hosts.
 */
const EmbedLayout = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();

  const config: EmbedConfig = useMemo(() => {
    const moduleFromPath = location.pathname.includes('/embed/configurateur')
      ? 'configurateur'
      : location.pathname.includes('/embed/solutions/')
        ? 'solution'
        : location.pathname.includes('/embed/solutions')
          ? 'solutions'
          : location.pathname.includes('/embed/panier')
            ? 'panier'
            : undefined;
    return {
      embedded: true,
      module: moduleFromPath,
      returnUrl: searchParams.get('returnUrl') ?? undefined,
    };
  }, [location.pathname, searchParams]);

  useEffect(() => {
    document.documentElement.classList.add('ethias-embed', 'ethias-embed-shell');
    document.body.classList.add('ethias-embed-shell');
    const stopResize = startResizeReporter(config.returnUrl ?? '*');
    sendToHost('embed:ready', { module: config.module }, config.returnUrl ?? '*');

    const offHost = onHostMessage((type, payload) => {
      if (type === 'host:config' && payload && typeof payload === 'object') {
        const tokens = (payload as { tokens?: Record<string, string> }).tokens;
        if (tokens) {
          for (const [k, v] of Object.entries(tokens)) {
            document.documentElement.style.setProperty(k, v);
          }
        }
      }
    });

    return () => {
      stopResize();
      offHost();
      document.documentElement.classList.remove('ethias-embed', 'ethias-embed-shell');
      document.body.classList.remove('ethias-embed-shell');
    };
  }, [config.module, config.returnUrl]);

  return (
    <EmbedProvider value={config}>
      <div className="ethias-embed-shell">
        <Outlet />
      </div>
    </EmbedProvider>
  );
};

export default EmbedLayout;
