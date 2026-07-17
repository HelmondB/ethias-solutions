import { createContext, useContext, ReactNode } from 'react';

export interface EmbedConfig {
  embedded: boolean;
  module?: 'configurateur' | 'solutions' | 'solution' | 'panier';
  returnUrl?: string; // host origin allowed to receive postMessage
}

const EmbedContext = createContext<EmbedConfig>({ embedded: false });

export const EmbedProvider = ({ value, children }: { value: EmbedConfig; children: ReactNode }) => (
  <EmbedContext.Provider value={value}>{children}</EmbedContext.Provider>
);

export const useEmbed = () => useContext(EmbedContext);

/** True when the app is rendered inside an AEM/iframe embed wrapper. */
export const useIsEmbedded = () => useContext(EmbedContext).embedded;
