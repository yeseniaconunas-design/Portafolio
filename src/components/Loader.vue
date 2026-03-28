<template>
  <div class="loader" :class="{ hide: isFinished }">

    <p class="text" :class="{ complete: !loading }">
      {{ loading ? 'Now Loading...' : 'Complete' }}
    </p>

    <div class="bar">
      <div class="progress"></div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const loading = ref(true)
const isFinished = ref(false)

onMounted(() => {
  // Cambia a "Complete"
  setTimeout(() => {
    loading.value = false
  }, 2000)

  // Desaparece suavemente
  setTimeout(() => {
    isFinished.value = true
  }, 3000)
})
</script>

<style scoped>
.loader {
  position: fixed;
  inset: 0;
  background: #000;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  color: white;
  font-family: 'Press Start 2P', cursive;
  transition: opacity 0.5s ease;
}

/* OCULTAR SUAVE */
.loader.hide {
  opacity: 0;
  pointer-events: none;
}

/* TEXTO */
.text {
  font-size: 12px;
  margin-bottom: 30px;
  transition: 0.3s;
}

/* EFECTO COMPLETE */
.text.complete {
  color: #4caf50;
  animation: blink 0.6s step-end 3;
}

/* BARRA */
.bar {
  width: 240px;
  height: 20px;
  border: 3px solid white;
  padding: 3px;
}

/* PROGRESO */
.progress {
  height: 100%;
  background: white;
  animation: load 2s linear forwards;
}

/* ANIMACIÓN CARGA */
@keyframes load {
  from {
    width: 0%;
  }
  to {
    width: 100%;
  }
}

/* PARPADEO FINAL */
@keyframes blink {
  50% {
    opacity: 0;
  }
}
</style>