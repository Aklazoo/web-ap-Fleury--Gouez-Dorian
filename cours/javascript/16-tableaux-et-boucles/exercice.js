// Effectif de l'équipe Blue Horizon
const joueurs = [
    { pseudo: "Maple", poste: "Support", scoreSaison: 2510 },
    { pseudo: "Quill", poste: "Initiateur", scoreSaison: 1870 },
    { pseudo: "Frostbyte", poste: "Duelliste", scoreSaison: 3620 },
];

// Variable pour accumuler toutes les lignes HTML
let lignesHtml = "";

// Parcours du tableau avec for...of
for (const joueur of joueurs) {
    lignesHtml += `
    <tr>
      <td>${joueur.pseudo}</td>
      <td>${joueur.poste}</td>
      <td>${joueur.scoreSaison}</td>
    </tr>
  `;
}

// Insertion en une seule fois dans le corps du tableau
const corpsTableau = document.querySelector("#corps-tableau");
corpsTableau.innerHTML = lignesHtml;
