/* HeiPard: variantenabhängige Werte ohne Neuladen.
   Dawn meldet jeden Variantenwechsel über publish('variant-change', { data: { sectionId, html, variant } }).
   html ist die Hauptprodukt-Sektion, bereits für die gewählte Variante gerendert.
   1. Alles mit data-heipard-vswap in dieser Sektion (Spec-Kacheln) wird daraus ersetzt.
   2. Jede HeiPard-Feature-Sektion wird über die Section Rendering API mit ?variant=ID neu geholt
      und als Ganzes ersetzt, danach werden die interaktiven Blöcke neu initialisiert.
      Laufende Clips (video[data-heipard-clip]) mit gleichem Schlüssel werden dabei übernommen.
   3. Teil T 5: Nur die Antwort zur zuletzt gewählten Variante ersetzt die Sektion, ältere Anfragen werden
      abgebrochen. Fehler: ein Wiederholversuch, danach Neuladen mit ?variant=ID, beides mit Spur in der Konsole. */
(function () {
  if (window.HeipardVariant) return;

  var FEATURE = '[data-heipard-feature-section]';

  function swapMarked(root, source) {
    if (!root || !source) return;
    root.querySelectorAll('[data-heipard-vswap]').forEach(function (el) {
      var key = el.getAttribute('data-heipard-vswap');
      var next = source.querySelector('[data-heipard-vswap="' + key + '"]');
      if (next && next.outerHTML !== el.outerHTML) el.replaceWith(next);
    });
  }

  function loadFeatureScript() {
    if (window.HeipardFeature || document.querySelector('script[src*="heipard-feature.js"]')) return;
    var src = document.querySelector(FEATURE)?.dataset.heipardFeatureScript;
    if (!src) return;
    var s = document.createElement('script');
    s.src = src;
    s.defer = true;
    document.head.appendChild(s);
  }

  // Teil T 5 (03.12.2026): je Sektion zählt nur die Anfrage zur zuletzt gewählten Variante.
  // Ältere Anfragen werden abgebrochen, eine trotzdem eintreffende alte Antwort wird verworfen.
  // Schlägt das Laden fehl: ein Wiederholversuch, danach lädt die Seite mit der gewählten Variante neu.
  var pending = {}; // Sektions-ID -> { seq, controller }
  var seqCounter = 0;

  function pageUrlFor(variantId) {
    var params = new URLSearchParams(window.location.search);
    params.set('variant', variantId);
    return window.location.pathname + '?' + params.toString();
  }

  function fetchFeature(section, variantId, signal) {
    var id = section.id.replace(/^shopify-section-/, '');
    // Bestehende Parameter bleiben (z. B. preview_key bei Entwürfen), variant und section_id werden gesetzt.
    var params = new URLSearchParams(window.location.search);
    params.set('variant', variantId);
    params.set('section_id', id);
    var url = window.location.pathname + '?' + params.toString();
    return fetch(url, { signal: signal })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      })
      .then(function (text) {
        var doc = new DOMParser().parseFromString(text, 'text/html');
        var next = doc.getElementById(section.id);
        if (!next) throw new Error('Sektion ' + section.id + ' fehlt in der Antwort');
        return next;
      });
  }

  function refreshFeature(section, variantId) {
    var prev = pending[section.id];
    if (prev) prev.controller.abort();
    var seq = ++seqCounter;
    var controller = new AbortController();
    pending[section.id] = { seq: seq, controller: controller };
    section.setAttribute('aria-busy', 'true');

    function isCurrent() {
      var p = pending[section.id];
      return p && p.seq === seq;
    }

    function attempt(n) {
      return fetchFeature(section, variantId, controller.signal).catch(function (err) {
        if (controller.signal.aborted || !isCurrent()) throw err;
        if (n < 1) {
          console.warn('[HeiPard] Feature-Sektion für Variante ' + variantId + ' nicht geladen, zweiter Versuch:', err);
          return attempt(n + 1);
        }
        throw err;
      });
    }

    return attempt(0)
      .then(function (next) {
        if (!isCurrent()) return; // Antwort zu einer älteren Wahl: verwerfen
        applyFeature(section, next);
        delete pending[section.id];
        section.removeAttribute('aria-busy');
      })
      .catch(function (err) {
        if (controller.signal.aborted || !isCurrent()) return; // abgelöst durch eine neuere Wahl
        delete pending[section.id];
        console.error('[HeiPard] Feature-Sektion für Variante ' + variantId + ' auch im zweiten Versuch nicht geladen, Seite lädt neu:', err);
        window.location.assign(pageUrlFor(variantId));
      });
  }

  function applyFeature(section, next) {
    // Laufende Clips (Auftrag Teil H): gleiches Video im neuen Markup -> altes Element samt Zustand
    // übernehmen, damit nichts neu startet oder flackert. Das Umhängen geschieht im selben Durchlauf,
    // ein spielendes Video wird dabei nicht angehalten; falls doch, läuft es an derselben Stelle weiter.
    var running = [];
    section.querySelectorAll('video[data-heipard-clip]').forEach(function (v) {
      if (v._heipardClip) running.push({ el: v, playing: !v.paused });
    });
    section.innerHTML = next.innerHTML;
    running.forEach(function (r) {
      var key = r.el.getAttribute('data-heipard-clip');
      var slot = section.querySelector('video[data-heipard-clip="' + key + '"]');
      if (!slot || slot._heipardClip) return;
      slot.replaceWith(r.el);
      if (r.playing && r.el.paused) r.el.play().catch(function () {});
    });
    if (section.innerHTML.indexOf('data-heipard-') !== -1) {
      if (window.HeipardFeature) window.HeipardFeature.init(section);
      else loadFeatureScript();
    }
  }

  function onVariantChange(event) {
    var data = event && event.data;
    if (!data || !data.variant || !data.variant.id) return;
    var main = document.getElementById('shopify-section-' + data.sectionId) || document;
    swapMarked(main, data.html);
    document.querySelectorAll(FEATURE).forEach(function (section) {
      refreshFeature(section.closest('.shopify-section') || section, data.variant.id);
    });
  }

  function start() {
    // PUB_SUB_EVENTS ist in constants.js als const deklariert und damit keine window-Eigenschaft.
    if (typeof subscribe !== 'function' || typeof PUB_SUB_EVENTS === 'undefined') return false;
    subscribe(PUB_SUB_EVENTS.variantChange, onVariantChange);
    return true;
  }

  window.HeipardVariant = { refresh: onVariantChange };

  if (!start()) {
    document.addEventListener('DOMContentLoaded', start);
  }
})();
