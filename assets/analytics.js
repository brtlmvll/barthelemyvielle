/* Mesure d'audience sans cookies (GoatCounter). Chantier T3.
   Inerte tant que CODE est vide. Ne compte que sur le vrai domaine,
   jamais sur les aperçus Netlify ni en local. Le chemin envoyé est la
   canonical de la page (comportement par défaut de GoatCounter). */
(function () {
  var CODE = ''; // nom du compte GoatCounter, ex. 'barthelemyvielle' pour barthelemyvielle.goatcounter.com
  if (!CODE || !/(^|\.)barthelemyvielle\.com$/.test(location.hostname)) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + CODE + '.goatcounter.com/count');
  document.head.appendChild(s);
})();
