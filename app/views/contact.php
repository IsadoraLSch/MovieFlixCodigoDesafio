<?php
// contact.php
?>
<main>
  <section style="max-width:700px;margin:auto;">
    <div class="form-card">
      <h3>Contato</h3>
      <?php if(!empty($_SESSION['contact_errors'])): ?>
        <div class="message error"><?=implode('<br>', $_SESSION['contact_errors']); unset($_SESSION['contact_errors']);?></div>
      <?php endif; ?>
      <?php if(!empty($_SESSION['contact_success'])): ?>
        <div class="message success"><?=$_SESSION['contact_success']; unset($_SESSION['contact_success']);?></div>
      <?php endif; ?>

      <form method="post" action="/movieflix/index.php?route=contact/send">
        <div class="form-group"><label>Nome</label><input type="text" name="name" id="contato-nome"></div>
        <div class="form-group"><label>E-mail</label><input type="email" name="email" id="contato-email"></div>
        <div class="form-group"><label>Mensagem</label><textarea name="message" id="contato-mensagem"></textarea></div>
        <button class="btn-form" type="submit">Enviar</button>
      </form>
    </div>
  </section>
</main>