<?php
// auth/login.php
?>
<main>
  <section style="max-width:600px;margin:auto;">
    <div class="form-card">
      <h3>Login</h3>
      <?php if(!empty($_SESSION['auth_error'])): ?>
        <div class="message error"><?=$_SESSION['auth_error']; unset($_SESSION['auth_error']);?></div>
      <?php endif; ?>
      <form method="post" action="/movieflix/index.php?route=auth/doLogin">
        <div class="form-group"><label>E-mail</label><input type="email" name="email" required></div>
        <div class="form-group"><label>Senha</label><input type="password" name="password" required></div>
        <button class="btn-form" type="submit">Entrar</button>
      </form>
    </div>
  </section>
</main>