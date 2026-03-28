<script setup>
import { ref, onMounted } from 'vue'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import Loader from './components/Loader.vue'

const isLoading = ref(true)

onMounted(() => {
  setTimeout(() => {
    isLoading.value = false
  }, 2500)
})
</script>

<template>
  <Loader v-if="isLoading" />
  

  <div v-else>
    <Navbar />

    <transition name="fade" mode="out-in">
      <router-view />
    </transition>

    <Footer />
  </div>
</template>