<script setup>
import perfil from '../assets/perfil.jpg'
</script>

<template>
  <section id="about" class="about">

    <h2>Sobre mí</h2>
    <p class="subtitle">
      Front-End Developer en formación | Profesora | Aprendiz constante
    </p>

    <div class="content">

      <!-- TEXTO -->
      <div class="text">
        <p>
          Soy desarrolladora Front-End en formación y profesora de inglés, 
          combinando habilidades técnicas con una fuerte orientación a la comunicación 
          y la experiencia de usuario.
        </p>

        <p>
          Me enfoco en crear interfaces claras, funcionales y visualmente atractivas, 
          utilizando tecnologías como HTML, CSS, JavaScript y Vue.
        </p>

        <p>
          Actualmente me encuentro en constante aprendizaje, explorando nuevas herramientas 
          y enfoques para mejorar mis habilidades y adaptarme a las necesidades del desarrollo web moderno.
        </p>

        <div class="skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>Vue</span>
        </div>
      </div>

      <!-- IMAGEN -->
      <div class="image">
        <img :src="perfil" alt="perfil" />
      </div>

    </div>

  </section>
</template>

<style scoped>

/* 🌸 CONTENEDOR PRINCIPAL */
.about {
  padding: 100px 60px;
  text-align: center;
  background: #e0bbf5;
  border: 3px solid #b8a1d9;
  box-shadow: 6px 6px 0px #b8a1d9;
  margin: 40px;
}

/* TÍTULO */
.about h2 {
  font-size: 28px;
  color: #c2185b;
  margin-bottom: 15px;
}

/* SUBTÍTULO */
.subtitle {
  color: #7b6d8d;
  margin-bottom: 30px;
  font-size: 12px;
}

/* CONTENIDO */
.content {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 60px;
  flex-wrap: wrap;
}

/* TEXTO */
.text {
  max-width: 500px;
  text-align: left;
  background: #ffe4ec;
  padding: 20px;
  border: 3px solid #d48ca3;
  box-shadow: 6px 6px 0px #d48ca3;
}

.text p {
  margin-bottom: 15px;
  color: #5a3a4a;
}

/* SKILLS */
.skills {
  margin-top: 20px;
}

.skills span {
  display: inline-block;
  background: #f8c8dc;
  padding: 6px 12px;
  margin: 5px;
  font-size: 12px;
  border: 2px solid #d48ca3;
}

/* IMAGEN */
.image img {
  width: 250px;
  border: 3px solid #ffafcc;

  box-shadow:
    4px 4px 0px #ffafcc,
    8px 8px 0px #ffc8dd;

  background: #fff;
}

</style>