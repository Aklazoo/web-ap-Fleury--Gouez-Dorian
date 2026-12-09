// Sélection de tous les boutons d'équipe
const boutonsEquipes = document.querySelectorAll('.bouton-equipe');

boutonsEquipes.forEach((bouton) => {
    // On sauvegarde le nom d'origine de l'équipe (ex: "Silent Vipers")
    const nomEquipe = bouton.textContent;

    bouton.addEventListener('click', (event) => {
        const boutonClique = event.currentTarget;
        const idCible = boutonClique.dataset.cible;
        const blocDetails = document.querySelector(`#${idCible}`);

        // Bascule l'affichage du bloc
        blocDetails.classList.toggle('cachee');

        // Met à jour le texte en conservant le nom de l'équipe
        if (blocDetails.classList.contains('cachee')) {
            boutonClique.textContent = `Afficher ${nomEquipe}`;
        } else {
            boutonClique.textContent = `Masquer ${nomEquipe}`;
        }
    });
});
