// Effectif de l'équipe Silent Vipers
const joueurs = [
    { pseudo: "Serpent", poste: "Duelliste", scoreSaison: 6140 },
    { pseudo: "Onyx", poste: "Controleur", scoreSaison: 4470 },
    { pseudo: "Whisper", poste: "Sentinelle", scoreSaison: 3890 },
    { pseudo: "Tempest", poste: "Initiateur", scoreSaison: 5030 },
];

const champRecherche = document.querySelector("#champ-recherche");
const corpsTableau = document.querySelector("#corps-tableau");

function afficherJoueurs(listeJoueurs) {
    // Vérifie si la liste reçue est vide
    if (listeJoueurs.length === 0) {
        corpsTableau.innerHTML = '<tr><td colspan="3">Aucun joueur ne correspond à la recherche.</td></tr>';
        return; // Arrête la fonction ici
    }

    let lignesTableau = "";

    for (const joueur of listeJoueurs) {
        lignesTableau += "<tr><td>" + joueur.pseudo + "</td><td>" + joueur.poste + "</td><td>" + joueur.scoreSaison + "</td></tr>";
    }

    corpsTableau.innerHTML = lignesTableau;
}

afficherJoueurs(joueurs);

champRecherche.addEventListener("input", () => {
    const recherche = champRecherche.value.toLowerCase();

    const joueursFiltres = joueurs.filter((joueur) => {
        return joueur.pseudo.toLowerCase().includes(recherche);
    });

    afficherJoueurs(joueursFiltres);
});
