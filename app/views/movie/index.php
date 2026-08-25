<?php
// movie/index.php
?>
<main>
  <section>
    <div class="section-header">
      <div>
        <h2 class="section-title">Filmes</h2>
        <p class="section-subtitle">Explore nosso catálogo.</p>
      </div>
      <div style="display:flex; gap:1rem; align-items:center;">
        <div class="search-bar">
          <input id="search-movies" placeholder="Buscar filmes...">
          <i class="fa-solid fa-magnifying-glass"></i>
        </div>
        <div class="counter">Total de Filmes: <span id="total-movies"><?=count($items)?></span></div>
      </div>
    </div>

    <div class="cards-grid" id="movies-grid">
      <?php foreach($items as $item): ?>
        <article class="card" data-id="<?=$item['id']?>">
          <img src="<?=htmlspecialchars($item['poster'])?>" alt="<?=htmlspecialchars($item['title'])?>">
          <div class="card-content">
            <h3 class="card-title"><?=htmlspecialchars($item['title'])?></h3>
            <p class="card-meta"><?=htmlspecialchars($item['genre'])?> • <?=$item['year']?></p>
            <p class="card-meta">Avaliação: <?=$item['rating']?></p>
            <a class="btn-secondary" href="/movieflix/index.php?route=movie/show&id=<?=$item['id']?>">Ver detalhes</a>
          </div>
        </article>
      <?php endforeach; ?>
    </div>
  </section>
</main>