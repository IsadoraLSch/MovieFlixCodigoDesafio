<?php
// header.php
?>
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Movie Flix</title>
<link href="/movieflix/public/css/style.css" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
</head>
<body>
<header>
  <div class="nav-container">
    <div class="logo"><i class="fa-solid fa-film"></i> Movie Flix</div>
    <nav>
      <a href="/movieflix/index.php?route=home/index" class="nav-link">Home</a>
      <a href="/movieflix/index.php?route=movie/index" class="nav-link">Filmes</a>
      <a href="/movieflix/index.php?route=genre/index" class="nav-link">Gêneros</a>
      <a href="/movieflix/index.php?route=contact/index" class="nav-link">Contato</a>
      <?php if(!empty($_SESSION['user'])): ?>
        <a href="/movieflix/index.php?route=auth/logout" class="nav-link">Sair</a>
      <?php else: ?>
        <a href="/movieflix/index.php?route=auth/register" class="nav-link">Cadastro</a>
        <a href="/movieflix/index.php?route=auth/login" class="nav-link">Login</a>
      <?php endif; ?>
    </nav>
    <div class="hamburger" id="hamburger-btn"><i class="fa-solid fa-bars"></i></div>
  </div>
  <div class="mobile-menu" id="mobile-menu">
    <a href="/movieflix/index.php?route=home/index" class="nav-link">Home</a>
    <a href="/movieflix/index.php?route=movie/index" class="nav-link">Filmes</a>
    <a href="/movieflix/index.php?route=genre/index" class="nav-link">Gêneros</a>
    <a href="/movieflix/index.php?route=contact/index" class="nav-link">Contato</a>
    <a href="/movieflix/index.php?route=auth/register" class="nav-link">Cadastro</a>
    <a href="/movieflix/index.php?route=auth/login" class="nav-link">Login</a>
  </div>
</header>