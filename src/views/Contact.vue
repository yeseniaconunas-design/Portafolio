<script setup>
</script>

<template>
  <section class="contact">

    <h2>Contacto</h2>
    <p class="subtitle">Puedes encontrarme aquí ✨</p>

    <div class="contact-card">

      <!-- GMAIL -->
      <a href="mailto:yesenia.con.una.s@gmail.com" class="contact-item">
        <i class="nes-icon gmail is-small"></i>
        <span>yesenia.con.una.s@gmail.com</span>
      </a>

      <!-- GITHUB -->
      <a 
        href="https://github.com/yeseniaconunas-design" 
        target="_blank" 
        class="contact-item"
      >
        <i class="nes-icon github is-small"></i>
        <span>GitHub</span>
      </a>

      <!-- LINKEDIN -->
      <a 
        href="https://linkedin.com/in/yesenia-rosales-orellana" 
        target="_blank" 
        class="contact-item"
      >
        <i class="nes-icon linkedin is-small"></i>
        <span>LinkedIn</span>
      </a>

    </div>

  </section>
</template>

<style scoped>

/* CONTENEDOR */
.contact {
  padding: 100px 60px;
  text-align: center;
}

/* TITULO */
.contact h2 {
  font-size: 28px;
  color: #c2185b;
  margin-bottom: 10px;
}

/* SUBTITULO */
.subtitle {
  color: #5a3a4a;
  margin-bottom: 40px;
}

/* TARJETA */
.contact-card {
  display: inline-block;
  padding: 30px;
  min-width: 300px;

  background: #ffe4ec;
  border: 3px solid #d48ca3;
  box-shadow: 6px 6px 0px #d48ca3;
}

/* ITEMS */
.contact-item {
  display: flex;
  align-items: center;
  gap: 12px;

  margin: 15px 0;
  text-decoration: none;
  color: #5a3a4a;
  font-size: 14px;

  transition: all 0.2s;
}

/* HOVER PIXEL */
.contact-item:hover {
  transform: translate(-2px, -2px);
  color: #c2185b;
}

/* ICONOS */
.contact-item i {
  transform: scale(0.9);
}

</style>