<?php
// Fourni : informations sur un joueur de l'équipe Blue Horizon
$prenomJoueur = "Quill";
$scoreSaison = 1870;
$nombreDeMatchs = 9;
$scoreMoyen = $scoreSaison / $nombreDeMatchs;
?>

<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Compétition e-sport</title>
</head>
<body>
    <h1>Score du joueur</h1>
    <p>Pseudo : <?php echo $prenomJoueur; ?></p>
    <p>Score de la saison : <?php echo $scoreSaison; ?></p>
    <p>Nombre de matchs : <?php echo $nombreDeMatchs; ?></p>
    <p>Score moyen par match : <?php echo $scoreMoyen; ?></p>

    <?php
    if ($scoreSaison > 3000) {
        echo "<p>Saison au-dessus de la moyenne</p>";
    } else {
        echo "<p>Saison en dessous de la moyenne</p>";
    }
    ?>

    <?php
date_default_timezone_set('Europe/Paris');

// Listes des jours et des mois en français
$jours = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
$mois = ['', 'janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

// Récupération des numéros du jour et du mois actuels
$nomJour = $jours[date('w')];
$numJour = date('j');
$nomMois = $mois[date('n')];
$annee = date('Y');
$heure = date('H:i');
?>

<p>Date du jour : <?php echo "$nomJour $numJour $nomMois $annee à $heure"; ?></p>
