<?php
// movie/show.php
?>
<main>
  <section style="max-width:900px;margin:auto;">
    <article class="card" style="display:flex; gap:1rem;">
      <div style="flex:1;">
        <img src="<?=htmlspecialchars($item['poster'])?>" alt="<?=htmlspecialchars($item['title'])?>" style="height:400px;object-fit:cover;">
      </div>
      <div style="flex:1;padding:1rem;">
        <h2><?=$item['title']?></h2>
        <div id="modal-meta">
          <span><?=$item['genre']?></span>
          <span><?=$item['year']?></span>
          <span><?=$item['duration']?></span>
        </div>
        <div id="modal-rating"><i class="fa-solid fa-star"></i> <?=$item['rating']?> / 10</div>
        <p id="modal-synopsis"><?=$item['synopsis']?></p>
        <a class="btn-secondary" href="/movieflix/index.php?route=movie/index">Voltar</a>
      </div>
    </article>
  </section>
</main>