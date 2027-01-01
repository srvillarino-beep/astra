/* Mundo Astra — utilidades del sitio (sin dependencias).
   1) Aviso de almacenamiento local (no usamos cookies de terceros).
   2) Analítica respetuosa con la privacidad (desactivada hasta configurarla).
   3) Carga diferida de imágenes fuera de la primera pantalla. */
(function () {
  "use strict";

  /* ============ ANALÍTICA (punto 19) ============
     Medición sin cookies y sin datos personales con GoatCounter.
     PARA ACTIVARLA: Jose debe crear la cuenta gratuita en goatcounter.com
     y pegar aquí el código de su sitio (el subdominio elegido, p. ej. "mundoastra").
     Mientras ASTRA_ANALYTICS_CODE esté vacío, no se carga nada ni se envía ningún dato. */
  var ASTRA_ANALYTICS_CODE = "srvillarino"; // cuenta de GoatCounter creada el 1 ene 2027
  if (ASTRA_ANALYTICS_CODE) {
    var gc = document.createElement("script");
    gc.async = true;
    gc.src = "https://gc.zgo.at/count.js";
    gc.setAttribute("data-goatcounter", "https://" + ASTRA_ANALYTICS_CODE + ".goatcounter.com/count");
    document.head.appendChild(gc);
  }

  /* ============ IDIOMA ACTUAL ============ */
  function currentLang() {
    try {
      var s = JSON.parse(localStorage.getItem("mundo-astra-ajustes-v1") || "{}");
      if (s && s.lang) return s.lang;
    } catch (e) {}
    return "es";
  }

  /* ============ AVISO DE ALMACENAMIENTO (punto 5) ============
     El sitio no usa cookies propias ni de terceros. Solo guarda en el
     dispositivo el progreso del juego y los ajustes (localStorage). */
  var TEXTS = {
    es: { msg: "Este sitio no usa cookies de terceros. Solo guarda en tu dispositivo el progreso del juego y tus ajustes.", ok: "Entendido", more: "Privacidad" },
    ca: { msg: "Aquest lloc no fa servir galetes de tercers. Només desa al teu dispositiu el progrés del joc i els teus ajustos.", ok: "Entesos", more: "Privacitat" },
    en: { msg: "This site uses no third-party cookies. It only stores your game progress and settings on your device.", ok: "Got it", more: "Privacy" },
    fr: { msg: "Ce site n'utilise aucun cookie tiers. Il enregistre uniquement votre progression et vos réglages sur votre appareil.", ok: "Compris", more: "Confidentialité" },
    de: { msg: "Diese Seite nutzt keine Cookies von Dritten. Sie speichert nur deinen Spielfortschritt und deine Einstellungen auf deinem Gerät.", ok: "Verstanden", more: "Datenschutz" },
    pt: { msg: "Este site não usa cookies de terceiros. Guarda apenas o progresso do jogo e as tuas definições no teu dispositivo.", ok: "Entendi", more: "Privacidade" }
  };
  var KEY = "mundo-astra-aviso-v1";
  var seen = false;
  try { seen = !!localStorage.getItem(KEY); } catch (e) {}
  if (!seen) {
    var t = TEXTS[currentLang()] || TEXTS.es;
    var bar = document.createElement("div");
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Aviso de privacidad");
    bar.style.cssText =
      "position:fixed;left:50%;transform:translateX(-50%);bottom:calc(0.75rem + env(safe-area-inset-bottom));z-index:60;" +
      "width:min(94vw,42rem);background:var(--surface,#fffaf0);color:var(--text,#232038);" +
      "border:1px solid var(--border,#ddd0b4);border-radius:1rem;box-shadow:0 10px 30px rgba(10,10,30,.25);" +
      "padding:.8rem 1rem;display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;font-family:inherit;";
    var p = document.createElement("p");
    p.style.cssText = "flex:1 1 16rem;margin:0;font-size:.92rem;line-height:1.45";
    p.textContent = t.msg;
    var link = document.createElement("a");
    link.href = "/privacidad";
    link.textContent = t.more;
    link.style.cssText = "font-weight:700;color:inherit;text-decoration:underline;min-height:2.75rem;display:inline-flex;align-items:center;padding:0 .4rem";
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = t.ok;
    btn.style.cssText =
      "min-height:2.75rem;border:0;border-radius:999px;padding:.55rem 1.2rem;font-weight:700;cursor:pointer;" +
      "background:var(--accent,#906c1d);color:var(--on-accent,#fffaf0);font-family:inherit;font-size:1rem";
    btn.addEventListener("click", function () {
      try { localStorage.setItem(KEY, "1"); } catch (e) {}
      bar.remove();
    });
    bar.appendChild(p);
    bar.appendChild(link);
    bar.appendChild(btn);
    document.body.appendChild(bar);
  }

  /* ============ CARGA DIFERIDA DE IMÁGENES (punto 12) ============
     Marca loading="lazy" en las imágenes que React va creando, salvo
     las dos primeras (las de la primera pantalla). */
  var count = 0;
  function tune(img) {
    count += 1;
    if (count > 2 && !img.hasAttribute("loading")) img.setAttribute("loading", "lazy");
    if (!img.hasAttribute("decoding")) img.setAttribute("decoding", "async");
  }
  var mo = new MutationObserver(function (records) {
    records.forEach(function (r) {
      r.addedNodes.forEach(function (n) {
        if (n.nodeType !== 1) return;
        if (n.tagName === "IMG") tune(n);
        if (n.querySelectorAll) n.querySelectorAll("img").forEach(tune);
      });
    });
  });
  mo.observe(document.body, { childList: true, subtree: true });
})();
