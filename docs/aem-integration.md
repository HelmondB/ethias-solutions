# Intégration AEM — Ethias Solutions

Ce document explique comment embarquer le **Configurateur**, le **Catalogue solutions**, une **Fiche solution** ou le **Panier** dans une page Adobe Experience Manager (AEM).

Trois formats sont supportés, du plus simple au plus natif :

1. **iframe** via le composant AEM "Embed / iframe" (mise en place immédiate).
2. **Web Component** `<ethias-embed>` (intégration plus "native", un seul `<script>` à charger).
3. **Composant AEM dédié** (HTL + clientlibs) — recommandé en production, voir section dédiée.

L'URL de base du site Ethias Solutions est `https://ethias-sol.moovizz.com` (à remplacer par le domaine custom le cas échéant).

---

## 1. Intégration par iframe

Routes disponibles (toutes sans header/footer, fond transparent) :

| Module | URL |
|---|---|
| Configurateur | `/embed/configurateur` |
| Catalogue solutions | `/embed/solutions` |
| Fiche solution | `/embed/solutions/{slug}` |
| Panier | `/embed/panier` |

Paramètre optionnel `?returnUrl=https://www.ethias.be` : restreint les `postMessage` à cet origin.

Snippet à coller dans un composant **Embed** AEM :

```html
<iframe
  id="ethias-configurator"
  src="https://ethias-sol.moovizz.com/embed/configurateur?returnUrl=https://www.ethias.be"
  style="width:100%;border:0;min-height:600px"
  title="Simulateur Ethias Solutions"
  allow="clipboard-write">
</iframe>

<script>
(function () {
  var frame = document.getElementById('ethias-configurator');
  window.addEventListener('message', function (e) {
    if (!e.data || e.data.source !== 'ethias-embed') return;
    // Optionnel mais recommandé : valider e.origin
    // if (e.origin !== 'https://ethias-sol.moovizz.com') return;
    switch (e.data.type) {
      case 'embed:resize':
        frame.style.height = (e.data.payload.height + 16) + 'px';
        break;
      case 'embed:submitQuote':
        // -> Relayer vers Adobe Forms / endpoint AEM
        fetch('/content/dam/ethias/forms/quote.json', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(e.data.payload),
        }).then(function () {
          frame.contentWindow.postMessage(
            { source: 'ethias-host', type: 'host:submitResult', payload: { ok: true } },
            '*'
          );
        });
        break;
    }
  });
})();
</script>
```

---

## 2. Intégration par Web Component

Un seul script à charger, puis n'importe quelle balise `<ethias-embed>` dans la page AEM.

```html
<script src="https://ethias-sol.moovizz.com/ethias-embed.js" defer></script>

<ethias-embed
  module="configurateur"
  return-url="https://www.ethias.be">
</ethias-embed>

<script>
  document.querySelector('ethias-embed').addEventListener('ethias:submitQuote', function (e) {
    // e.detail = payload du devis (cf. § Payload)
    fetch('/bin/ethias/quote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(e.detail),
    }).then(function () {
      e.target.send('host:submitResult', { ok: true });
    });
  });
</script>
```

### Attributs

| Attribut | Valeurs | Description |
|---|---|---|
| `module` | `configurateur` \| `solutions` \| `solution` \| `panier` | Module à afficher |
| `slug` | string | Requis si `module="solution"` (ex : `borne-ethylotest`) |
| `src-origin` | URL | Override de l'origine source (défaut : origine du script) |
| `return-url` | URL | Origin AEM autorisé pour les `postMessage` |

### Événements custom (CustomEvent)

| Nom | `detail` |
|---|---|
| `ethias:ready` | `{ module }` |
| `ethias:resize` | `{ height }` (déjà géré en interne) |
| `ethias:submitQuote` | payload de devis (cf. ci-dessous) |
| `ethias:navigate` | `{ path }` |

L'élément expose aussi une méthode `send(type, payload)` pour répondre à l'embed (notamment `host:submitResult`).

---

## 3. Composant AEM natif (recommandé en prod)

Squelette minimal d'un composant **`ethias-embed`** dans `apps/ethias/components/content/ethiasEmbed/` :

```html
<!--/* ethiasEmbed.html */-->
<sly data-sly-use.cfg="com.ethias.aem.EthiasEmbedModel"></sly>
<ethias-embed
  module="${cfg.module @ context='attribute'}"
  slug="${cfg.slug @ context='attribute'}"
  return-url="${cfg.returnUrl @ context='attribute'}">
</ethias-embed>
```

- Dialog Touch UI : exposer `module` (select), `slug` (textfield, visible si module=solution), `returnUrl` (textfield).
- Clientlib `ethias.embed` : déclarer une dépendance JS unique vers `https://ethias-sol.moovizz.com/ethias-embed.js` (ou héberger une copie dans la DAM si la politique sécurité l'exige).
- CSP : autoriser `frame-src https://ethias-sol.moovizz.com` et `script-src` correspondant.

---

## Payload de devis (`embed:submitQuote` / `ethias:submitQuote`)

```json
{
  "contactName": "Jean Dupont",
  "contactEmail": "jean.dupont@entreprise.be",
  "contactPhone": "+32 ...",
  "companySize": "51-200 employés",
  "sector": "construction",
  "employeeCount": "150",
  "risks": ["securite", "formation"],
  "selectedSolutions": ["borne-ethylotest", "formation-vr"],
  "estimatedBudgetMin": 12000,
  "estimatedBudgetMax": 25000,
  "message": "…",
  "status": "new"
}
```

Mapping suggéré côté Adobe Forms : un champ par clé de premier niveau ; `risks` et `selectedSolutions` en multi-valeurs (csv ou JSON).

Après traitement, le host **doit** répondre :

```js
iframe.contentWindow.postMessage(
  { source: 'ethias-host', type: 'host:submitResult', payload: { ok: true } },
  '*' // ou l'origin Ethias Solutions
);
```

Sans réponse en 8 s, l'embed affiche un message générique de confirmation.

---

## Theming aux tokens ethias.be

L'embed charge automatiquement la classe `.ethias-embed` qui réaligne les variables CSS sur la charte Ethias (orange `hsl(22 100% 50%)`, typo Open Sans, radius 0.375rem). Pour affiner depuis AEM :

```js
iframe.contentWindow.postMessage({
  source: 'ethias-host',
  type: 'host:config',
  payload: { tokens: { '--primary': '22 100% 50%', '--radius': '0.25rem' } }
}, '*');
```

---

## Sécurité

- **Validez `event.origin`** dans tous les handlers `message` côté AEM (allowlist du domaine Ethias Solutions).
- Renseignez `return-url` / `?returnUrl=` pour que l'embed cible un origin précis plutôt que `*`.
- CSP recommandé sur la page AEM : `frame-src 'self' https://ethias-sol.moovizz.com; script-src 'self' https://ethias-sol.moovizz.com`.
- L'embed n'utilise **aucun backend tiers** pour la soumission : le payload part par `postMessage` et c'est AEM/Adobe Forms qui orchestre l'envoi.

---

## Démo

Une page de démonstration locale est disponible à `/embed-demo` (hors navigation). Elle affiche les 4 modules dans une iframe et logue les `postMessage` reçus, en simulant la réponse `host:submitResult`.
