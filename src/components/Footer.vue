<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">

    <!-- IZQUIERDA -->
    <p class="copy">© {{ year }} Yesenia con una s </p>

    <!-- DERECHA -->
    <div class="icons">
      <a href="https://github.com/yeseniaconunas-design" target="_blank">
        <i class="nes-icon github is-small"></i>
      </a>

      <a href="https://linkedin.com/in/yesenia-rosales-orellana" target="_blank">
        <i class="nes-icon linkedin is-small"></i>
      </a>
    </div>

  </footer>
</template>

<style scoped>
.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;

  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 15px 30px;

  background: #ffe4ec;
  border-top: 3px solid #d48ca3;
  box-shadow: 0 -4px 0px #d48ca3;
}

/* TEXTO IZQUIERDA */
.copy {
  font-size: 12px;
  color: #5a3a4a;
}

/* ICONOS DERECHA */
.icons {
  display: flex;
  gap: 15px;
}

/* LINKS */
.icons a {
  transition: transform 0.2s;
}

/* HOVER */
.icons a:hover {
  transform: scale(1.2);
}
</style>