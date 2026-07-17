import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BasketProvider } from "@/contexts/BasketContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Index from "./pages/Index";
import Solutions from "./pages/Solutions";
import SolutionDetail from "./pages/SolutionDetail";
import Configurator from "./pages/Configurator";
import Content from "./pages/Content";
import CaseStudies from "./pages/CaseStudies";
import CaseStudyDetail from "./pages/CaseStudyDetail";
import Basket from "./pages/Basket";
import NotFound from "./pages/NotFound";
import EmbedLayout from "./layouts/EmbedLayout";
import EmbedDemo from "./pages/embed/EmbedDemo";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

const Chrome = ({ children }: { children: React.ReactNode }) => {
  const { pathname } = useLocation();
  const isEmbed = pathname.startsWith("/embed/");
  return (
    <>
      {!isEmbed && <Header />}
      {children}
      {!isEmbed && <Footer />}
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <BasketProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Chrome>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/solutions" element={<Solutions />} />
              <Route path="/solutions/:slug" element={<SolutionDetail />} />
              <Route path="/configurateur" element={<Configurator />} />
              <Route path="/contenu" element={<Content />} />
              <Route path="/cas-concrets" element={<CaseStudies />} />
              <Route path="/cas-concrets/:slug" element={<CaseStudyDetail />} />
              <Route path="/panier" element={<Basket />} />
              <Route path="/embed-demo" element={<EmbedDemo />} />
              <Route path="/embed" element={<EmbedLayout />}>
                <Route path="configurateur" element={<Configurator />} />
                <Route path="solutions" element={<Solutions />} />
                <Route path="solutions/:slug" element={<SolutionDetail />} />
                <Route path="panier" element={<Basket />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Chrome>
        </BrowserRouter>
      </BasketProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
