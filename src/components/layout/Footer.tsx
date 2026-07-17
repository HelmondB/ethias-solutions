import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container-ethias py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 font-display font-bold text-xl mb-4">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-accent-foreground text-sm font-bold">E</span>
              </div>
              Ethias Solutions
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Votre partenaire prévention des risques professionnels. Des solutions concrètes, mesurables et adaptées à votre secteur.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Solutions</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li><Link to="/solutions" className="hover:opacity-100 transition-opacity">Catalogue</Link></li>
              <li><Link to="/configurateur" className="hover:opacity-100 transition-opacity">Simulateur</Link></li>
              <li><Link to="/solutions?format=borne" className="hover:opacity-100 transition-opacity">Bornes éthylotest</Link></li>
              <li><Link to="/solutions?format=formation" className="hover:opacity-100 transition-opacity">Formations</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Ressources</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li><Link to="/contenu" className="hover:opacity-100 transition-opacity">Centre de ressources</Link></li>
              <li><Link to="/contenu?type=webinaire" className="hover:opacity-100 transition-opacity">Webinaires</Link></li>
              <li><Link to="/contenu?type=article" className="hover:opacity-100 transition-opacity">Articles</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li>info@ethias-solutions.be</li>
              <li>+32 (0)4 220 31 11</li>
              <li>Rue des Guillemins 9, 4000 Liège</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs opacity-50">© 2026 Ethias Solutions. Tous droits réservés.</p>
          <div className="flex gap-6 text-xs opacity-50">
            <span className="hover:opacity-100 cursor-pointer transition-opacity">Politique de confidentialité</span>
            <span className="hover:opacity-100 cursor-pointer transition-opacity">Conditions générales</span>
            <span className="hover:opacity-100 cursor-pointer transition-opacity">Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
