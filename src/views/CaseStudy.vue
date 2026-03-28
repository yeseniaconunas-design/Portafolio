<script setup>
</script>

<template>
  <section class="case">

    <h2>Caso de Estudio</h2>

    <div class="card">

      <h3>Catálogo de Libros con Vue.js</h3>

      <p class="intro">
        Aplicación web desarrollada para gestionar un catálogo personal de libros, 
        permitiendo al usuario visualizar, filtrar y administrar información de forma dinámica.
      </p>

      <div class="grid">

        <div class="item">
          <h4>📌 Descripción</h4>
          <p>
            Desarrollo de una aplicación SPA utilizando Vue.js para administrar un catálogo 
            de libros con funcionalidades CRUD completas.
          </p>
        </div>

        <div class="item">
          <h4>⚡ Desafío</h4>
          <p>
            Implementar una estructura escalable con múltiples vistas, manejo de estado 
            y persistencia de datos sin backend.
          </p>
        </div>

        <div class="item">
          <h4>💡 Solución</h4>
          <p>
            Se organizó la aplicación en componentes reutilizables, vistas independientes 
            y un servicio centralizado (bookService) para gestionar la lógica de datos.
          </p>
        </div>

        <div class="item">
          <h4>🛠️ Tecnologías</h4>
          <p>
            Vue.js, Vue Router, JavaScript, HTML, CSS, LocalStorage
          </p>
        </div>

        <div class="item">
          <h4>📈 Aprendizajes</h4>
          <p>
            Comprensión de SPA, manejo de rutas, uso de propiedades computadas y 
            comunicación entre componentes mediante eventos.
          </p>
        </div>

        <div class="item">
          <h4>📊 Impacto</h4>
          <p>
            Implementación de un sistema funcional de gestión de datos en el navegador, 
            mejorando la organización y acceso a la información sin necesidad de backend.
          </p>
        </div>

        <div class="item">
          <h4>🧠 Habilidades</h4>
          <p>
            Desarrollo con Vue.js, estructuración de proyectos, lógica de programación, 
            manipulación de datos y diseño de interfaces.
          </p>
        </div>

        <div class="item">
          <h4>⭐ Justificación</h4>
          <p>
            Este proyecto refleja mi capacidad para desarrollar aplicaciones completas 
            utilizando Vue.js, integrando múltiples conceptos clave del desarrollo frontend.
          </p>
        </div>

      </div>

      <!-- BOTÓN -->
      <div class="actions">
        <a href="https://github.com/yeseniaconunas-design/Modulo-6---Catalogo-de-Libros" target="_blank">
          <button>Ver repositorio</button>
        </a>
      </div>

    </div>

  </section>
</template>

<style scoped>

/* CONTENEDOR */
.case {
  padding: 100px 60px;
  text-align: center;
}

/* TITULO */
.case h2 {
  font-size: 28px;
  color: #c2185b;
  margin-bottom: 40px;
}

/* TARJETA */
.card {
  max-width: 900px;
  margin: auto;
  background: #ffe4ec;
  padding: 30px;
  border: 3px solid #d48ca3;
  box-shadow: 6px 6px 0px #d48ca3;
  text-align: left;
}

/* TITULO PROYECTO */
.card h3 {
  color: #c2185b;
  margin-bottom: 10px;
}

/* INTRO */
.intro {
  margin-bottom: 20px;
  color: #5a3a4a;
}

/* GRID */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

/* ITEMS */
.item {
  background: #fff;
  padding: 15px;
  border: 2px solid #d48ca3;
}

/* TITULO ITEM */
.item h4 {
  margin-bottom: 8px;
  font-size: 14px;
  color: #c2185b;
}

/* TEXTO */
.item p {
  font-size: 12px;
  color: #555;
}

/* BOTÓN */
.actions {
  text-align: center;
  margin-top: 30px;
}

button {
  background: #ffd6a5;
  border: 3px solid #ffb4a2;
  box-shadow: 4px 4px 0px #ffb4a2;
  padding: 12px 20px;
  cursor: pointer;
  font-size: 12px;
}

button:hover {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0px #ffb4a2;
}

</style>