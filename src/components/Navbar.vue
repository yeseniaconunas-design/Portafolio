<template>
  <header class="navbar">
    <div class="logo">Yesenia con una s </div>

   <nav>
  <router-link to="/">Inicio</router-link>
  <router-link to="/about">Sobre mí</router-link>
  <router-link to="/projects">Proyectos</router-link>
  <router-link to="/contact">Contacto</router-link>
  <router-link to="/case">Caso de estudio</router-link>
</nav>
  </header>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 1000;
}
/* NAVBAR CONTENEDOR */
.navbar {
  display: flex;
  justify-content: space-between; 
  align-items: center;
  padding: 20px 60px;

  background: #ffd6e7;
  border-bottom: 4px solid #d48ca3;
}

/* LOGO */
.logo {
  font-weight: bold;
  font-size: 16px;
  color: #7b6d8d;
  white-space: nowrap;
}

/* NAV */
nav {
  display: flex;
  gap: 30px; /* espacio entre links */
}

/* LINKS */
nav a {
  text-decoration: none;
  color: #5a3a4a;
  font-size: 14px; 
  transition: 0.2s;
}

/* HOVER */
nav a:hover {
  color: #ff8fab;
}

/* ACTIVO */
nav a.router-link-active {
  color: #ff4d88;
  font-weight: bold;
}
</style>