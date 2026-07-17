/**
 * Ethias Solutions — Web Component for AEM integration.
 *
 * Usage in AEM (HTL / plain HTML):
 *
 *   <script src="https://ethias-sol.moovizz.com/ethias-embed.js" defer></script>
 *   <ethias-embed module="configurateur"></ethias-embed>
 *
 * Attributes:
 *   module       configurateur | solutions | solution | panier (default: configurateur)
 *   slug         required when module="solution" (e.g. "borne-ethylotest")
 *   src-origin   override the host origin (default: script's origin)
 *   return-url   passed to the embed as ?returnUrl=… to restrict postMessage targets
 *
 * Events dispatched on the element:
 *   ethias:ready          { module }
 *   ethias:submitQuote    { payload }   <- relay this to Adobe Forms
 *   ethias:navigate       { path }
 */
(function () {
  if (customElements.get('ethias-embed')) return;

  // Resolve the origin from the currently executing <script> tag.
  var currentScript = document.currentScript ||
    (function () { var s = document.getElementsByTagName('script'); return s[s.length - 1]; })();
  var DEFAULT_ORIGIN = currentScript ? new URL(currentScript.src, location.href).origin : '';

  function buildPath(module, slug) {
    switch (module) {
      case 'solutions': return '/embed/solutions';
      case 'solution':  return '/embed/solutions/' + encodeURIComponent(slug || '');
      case 'panier':    return '/embed/panier';
      case 'configurateur':
      default:          return '/embed/configurateur';
    }
  }

  class EthiasEmbed extends HTMLElement {
    static get observedAttributes() { return ['module', 'slug', 'src-origin', 'return-url']; }

    constructor() {
      super();
      this._onMessage = this._onMessage.bind(this);
    }

    connectedCallback() {
      var shadow = this.attachShadow({ mode: 'open' });
      var style = document.createElement('style');
      style.textContent =
        ':host{display:block;width:100%;}' +
        'iframe{width:100%;border:0;display:block;min-height:600px;background:transparent;}';
      var iframe = document.createElement('iframe');
      iframe.setAttribute('allow', 'clipboard-write');
      iframe.setAttribute('title', 'Ethias Solutions — ' + (this.getAttribute('module') || 'configurateur'));
      iframe.src = this._buildSrc();
      shadow.appendChild(style);
      shadow.appendChild(iframe);
      this._iframe = iframe;
      window.addEventListener('message', this._onMessage);
    }

    disconnectedCallback() {
      window.removeEventListener('message', this._onMessage);
    }

    attributeChangedCallback() {
      if (this._iframe) this._iframe.src = this._buildSrc();
    }

    _buildSrc() {
      var origin = this.getAttribute('src-origin') || DEFAULT_ORIGIN;
      var path = buildPath(this.getAttribute('module'), this.getAttribute('slug'));
      var ret = this.getAttribute('return-url');
      return origin + path + (ret ? '?returnUrl=' + encodeURIComponent(ret) : '');
    }

    _onMessage(e) {
      if (!e.data || e.data.source !== 'ethias-embed') return;
      if (!this._iframe || e.source !== this._iframe.contentWindow) return;
      var type = e.data.type;
      var payload = e.data.payload;
      if (type === 'embed:resize' && payload && typeof payload.height === 'number') {
        this._iframe.style.height = (payload.height + 16) + 'px';
      }
      var evtName = type.replace('embed:', 'ethias:');
      this.dispatchEvent(new CustomEvent(evtName, { detail: payload, bubbles: true, composed: true }));
    }

    /** Send a host->embed message, e.g. element.send('host:submitResult', { ok: true }) */
    send(type, payload) {
      if (!this._iframe || !this._iframe.contentWindow) return;
      this._iframe.contentWindow.postMessage({ source: 'ethias-host', type: type, payload: payload }, '*');
    }
  }

  customElements.define('ethias-embed', EthiasEmbed);
})();
