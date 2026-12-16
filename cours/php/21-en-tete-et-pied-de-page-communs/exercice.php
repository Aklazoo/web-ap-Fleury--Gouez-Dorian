<?php
if (
    isset($_POST['pseudo']) && !empty($_POST['pseudo']) &&
    isset($_POST['equipe']) && !empty($_POST['equipe'])
) {
    $pseudoSaisi = htmlspecialchars($_POST['pseudo']);
    $equipeSaisie = htmlspecialchars($_POST['equipe']);

    $messageAccueil = "<p>Bienvenue, " . $pseudoSaisi . " !</p>";
    $messageAccueilEquipe = "<p>" . $pseudoSaisi . ", bienvenue dans l'équipe " . $equipeSaisie . " !</p>";
} else {
    $messageAccueil = "";
    $messageAccueilEquipe = "";
}

$titrePage = 'Rejoindre la compétition';

include 'entete.php';
?>

  <h1>Rejoindre la compétition</h1>

  <?php echo $messageAccueil; ?>
  <?php echo $messageAccueilEquipe; ?>

  <form method="post" action="exercice.php">
    <p>
      <label for="pseudo">Choisir un pseudo :</label>
      <input type="text" id="pseudo" name="pseudo" required>
    </p>

    <h2>Rejoindre une équipe</h2>
    <p>
      <label for="equipe">Choisir une équipe :</label>
      <input type="text" id="equipe" name="equipe" required>
    </p>

    <button type="submit">Valider</button>
  </form>

<?php include 'pied.php'; ?>
