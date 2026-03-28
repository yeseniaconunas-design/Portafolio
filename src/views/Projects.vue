<script setup>
import proyecto1 from '../assets/proyecto1.png'
import proyecto2 from '../assets/proyecto2.png'
import proyecto3 from '../assets/proyecto3.jpeg'

const projects = [
  {
    title: "Gestor de tareas",
    description: "Aplicación para gestionar tareas usando JavaScript.",
    image: proyecto1,
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/yeseniaconunas-design/Modulo-5---Gestor-de-tareas"
  },
  {
    title: "Catálogo de libros",
    description: "Proyecto de catálogo de libros con funcionalidades dinámicas.",
    image: proyecto2,
    tags: ["Vue2", "CSS", "JavaScript"],
    link: "https://github.com/yeseniaconunas-design/Modulo-6---Catalogo-de-Libros"
  },
  {
    title: "Catálogo de productos tecnológicos",
    description: "Proyecto de catálogo de tecnología.",
    image: proyecto3,
    tags: ["Vue2", "Vuetify", "JavaScript"],
    link: "https://github.com/yeseniaconunas-design/Modulo-7---Catalogo-tecnologia"
  }
]
</script>

<template>
  <section class="projects">

    <h2>Proyectos</h2>

    <div class="cards">

      <div 
        class="card" 
        v-for="(project, index) in projects" 
        :key="index"
      >

        <!-- IMAGEN -->
        <img :src="project.image" alt="proyecto" />

        <!-- INFO -->
        <h3>{{ project.title }}</h3>
        <p>{{ project.description }}</p>

        <!-- TAGS -->
        <div class="tags">
          <span v-for="(tag, i) in project.tags" :key="i">
            {{ tag }}
          </span>
        </div>

        <!-- BOTÓN -->
        <a v-if="project.link" :href="project.link" target="_blank">
          <button class="btn">Ver en GitHub</button>
        </a>

        <button v-else class="btn disabled">
          Próximamente
        </button>

      </div>

    </div>

  </section>
</template>

<style scoped>

/* CONTENEDOR */
.projects {
  padding: 100px 60px;
  text-align: center;
}

/* TITULO */
.projects h2 {
  font-size: 28px;
  color: #c2185b;
  margin-bottom: 40px;
}

/* GRID */
.cards {
  display: flex;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
}

/* TARJETA */
.card {
  width: 300px;
  background: #ffe4ec;
  border: 3px solid #d48ca3;
  box-shadow: 6px 6px 0px #d48ca3;
  overflow: hidden;
  text-align: center; /* 👈 centrado */
  padding-bottom: 15px;
  transition: transform 0.2s, box-shadow 0.2s;
}

/* HOVER */
.card:hover {
  transform: translate(-5px, -5px);
  box-shadow: 10px 10px 0px #d48ca3;
}

/* IMAGEN */
.card img {
  width: 100%;
  height: 150px;
  object-fit: cover;
}

/* TITULO */
.card h3 {
  margin: 10px;
  color: #c2185b;
}

/* TEXTO */
.card p {
  margin: 0 10px 10px;
  font-size: 13px;
  color: #5a3a4a;
}

/* TAGS */
.tags {
  margin: 10px;
}

.tags span {
  display: inline-block;
  background: #f8c8dc;
  border: 2px solid #d48ca3;
  padding: 4px 8px;
  font-size: 10px;
  margin: 3px;
}

/* BOTÓN */
.btn {
  margin: 10px;
  background: #ffd6a5;
  border: 3px solid #ffb4a2;
  box-shadow: 4px 4px 0px #ffb4a2;
  font-size: 10px;
  cursor: pointer;
  padding: 10px;
}

/* HOVER BOTÓN */
.btn:hover {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0px #ffb4a2;
}

/* DESACTIVADO */
.disabled {
  background: #ddd;
  border-color: #bbb;
  box-shadow: none;
  cursor: not-allowed;
}

</style>