<?php
// auth/register.php
?>
<main>
  <section style="max-width:600px;margin:auto;">
    <div class="form-card">
      <h3>Cadastro</h3>
      <?php if(!empty($_SESSION['register_error'])): ?>
        <div class="message error"><?=$_SESSION['register_error']; unset($_SESSION['register_error']);?></div>
      <?php endif; ?>
      <?php if(!empty($_SESSION['register_success'])): ?>
        <div class="message success"><?=$_SESSION['register_success']; unset($_SESSION['register_success']);?></div>
      <?php endif; ?>
      <form method="post" action="/movieflix/index.php?route=auth/doRegister">
        <div class="form-group"><label>Nome</label><input type="text" name="name" required></div>
        <div class="form-group"><label>E-mail</label><input type="email" name="email" required></div>
        <div class="form-group"><label>Senha</label><input type="password" name="password" required></div>
        <div class="form-group"><label>Confirmar senha</label><input type="password" name="password_confirm" required></div>
        <button class="btn-form" type="submit">Cadastrar</button>
      </form>
    </div>
  </section>
</main>