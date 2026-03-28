<script setup>
</script>

<template>
  <section class="home">

    <div class="content">
      <h1>Hola, soy Yesenia </h1>
      <p>Desarrolladora Front-End Trainee</p>

      <button @click="$router.push('/projects')">
        Ver proyectos
      </button>
    </div>

  </section>
</template>

<style scoped>
.home {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 90vh;
  padding: 120px 20px;
  text-align: center;
}

/* 🌸 CONTENIDO */
.content {
  max-width: 600px;
  padding: 30px;
  background: #ffe4ec;
  border: 3px solid #d48ca3;
  box-shadow: 6px 6px 0px #d48ca3;
}

/* 🎮 TÍTULO */
h1 {
  font-size: 22px;
  color: #c2185b;
  margin-bottom: 20px;
}

/* TEXTO */
p {
  font-size: 14px;
  margin-bottom: 25px;
  color: #5a3a4a;
}

/* BOTÓN PIXEL */
button {
  background: #f8c8dc;
  border: 3px solid #d48ca3;
  padding: 12px 20px;
  font-size: 10px;
  cursor: pointer;
  box-shadow: 4px 4px 0px #d48ca3;
  transition: 0.1s;
}

button:hover {
  background: #f4b6cf;
}

button:active {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0px #d48ca3;
}
</style>