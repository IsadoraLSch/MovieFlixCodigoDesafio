<?php
// home.php
?>
<section class="banner" id="home">
  <div class="banner-rotator">
    <div class="banner-slide active" style="background-image:url('https://upload.wikimedia.org/wikipedia/en/5/53/Blade_Runner_poster.jpg');"></div>
    <div class="banner-slide" style="background-image:url('https://upload.wikimedia.org/wikipedia/en/c/c1/The_Matrix_Poster.jpg');"></div>
    <div class="banner-slide" style="background-image:url('https://upload.wikimedia.org/wikipedia/en/7/7f/Inception_ver3.jpg');"></div>
  </div>
  <div class="banner-content">
    <h1>Bem-vindo ao <span>Movie Flix</span></h1>
    <p>Seu catálogo de filmes favorito — clássicos, modernos e animações.</p>
    <div class="banner-buttons">
      <a class="btn-primary" href="/movieflix/index.php?route=movie/index"><i class="fa-solid fa-play"></i> Explorar</a>
      <a class="btn-secondary" href="/movieflix/index.php?route=auth/register"><i class="fa-solid fa-user-plus"></i> Criar conta</a>
    </div>
  </div>
</section>

<main>
  <section>
    <h2 style="margin-top:1.5rem;">Destaques</h2>
    <div class="cards-grid">
      <?php foreach(array_slice($movies,0,4) as $m): ?>
        <article class="card">
          <img src="<?=htmlspecialchars($m['poster'])?>" alt="<?=htmlspecialchars($m['title'])?>">
          <div class="card-content">
            <h3 class="card-title"><?=htmlspecialchars($m['title'])?></h3>
            <p class="card-meta"><?=htmlspecialchars($m['genre'])?> • <?=$m['year']?></p>
            <a class="btn-secondary" href="/movieflix/index.php?route=movie/show&id=<?=$m['id']?>">Ver detalhes</a>
          </div>
        </article>
      <?php endforeach; ?>
    </div>
  </section>
</main>