// ─── IMC Calculator — Cordova safe ───────────────────────────
// Pas de dépendances externes, pas de fetch, pas d'import

function calculerIMC() {
    var poidsEl  = document.getElementById('poids');
    var tailleEl = document.getElementById('taille');
    var poids    = parseFloat(poidsEl.value);
    var taille   = parseFloat(tailleEl.value);

    if (!poids || !taille || poids <= 0 || taille <= 0 || taille > 3) {
        secouer(poidsEl);
        secouer(tailleEl);
        return;
    }

    var imc     = poids / (taille * taille);
    var arrondi = imc.toFixed(1);

    var statut, couleur;

    if (imc < 16.5) {
        statut = "Dénutrition";      couleur = "c-blue";
    } else if (imc < 18.5) {
        statut = "Maigreur";         couleur = "c-warn";
    } else if (imc < 25) {
        statut = "Poids normal ✓";   couleur = "c-ok";
    } else if (imc < 30) {
        statut = "Surpoids";         couleur = "c-warn";
    } else if (imc < 35) {
        statut = "Obésité modérée";  couleur = "c-danger";
    } else {
        statut = "Obésité sévère";   couleur = "c-danger";
    }

    // Position curseur gauge : plage 14–40 → 3%–97%
    var pos = ((imc - 14) / (40 - 14)) * 100;
    if (pos < 3)  pos = 3;
    if (pos > 97) pos = 97;

    var html =
        '<div class="result-card">' +
            '<div class="result-label">Votre résultat</div>' +
            '<div class="imc-score ' + couleur + '">' + arrondi + '</div>' +
            '<div class="imc-status ' + couleur + '">' + statut + '</div>' +
            '<div class="gauge-track">' +
                '<div class="gauge-cursor" style="left:' + pos.toFixed(1) + '%"></div>' +
            '</div>' +
            '<div class="gauge-labels">' +
                '<span>Dénutrition</span><span>Normal</span><span>Obésité</span>' +
            '</div>' +
            '<div class="scale-hint">' +
                ligneScale('#63b3ed', 'Dénutrition',     '< 16,5') +
                ligneScale('#ed8936', 'Maigreur',         '16,5 – 18,5') +
                ligneScale('#48bb78', 'Normal',           '18,5 – 25') +
                ligneScale('#ed8936', 'Surpoids',         '25 – 30') +
                ligneScale('#f56565', 'Obésité',          '> 30') +
            '</div>' +
        '</div>';

    var div = document.getElementById('resultat');
    div.innerHTML = html;
}

function ligneScale(couleur, label, plage) {
    return '<div class="scale-row">' +
               '<span class="left">' +
                   '<span class="dot" style="background:' + couleur + '"></span>' +
                   label +
               '</span>' +
               '<span class="right">' + plage + '</span>' +
           '</div>';
}

function secouer(el) {
    el.classList.remove('shake');
    // Force reflow pour que l'animation se rejoue
    void el.offsetWidth;
    el.classList.add('shake');
    el.addEventListener('animationend', function handler() {
        el.classList.remove('shake');
        el.removeEventListener('animationend', handler);
    });
}