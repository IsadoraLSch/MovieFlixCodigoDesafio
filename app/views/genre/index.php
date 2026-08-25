<?php
// genre/index.php
?>

<main>
    <section>
        <h2 class="section-title">Gêneros</h2>
        <div style="display:flex/{ gap:1rem; flex-wrap:wrap; margin-top:1rem}">
        <?php foreach($items as $g):?>
        <div class="genre-pill"><?=htmlspecialchars($g['name'])?></div>
        <?php endforeach?>
    </div>
    </section>
</main>