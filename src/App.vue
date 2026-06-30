<template>
  <Header />
  <router-view />
  <Footer />
</template>

<script setup>
import Header from './components/UI/Header.vue'
import Footer from './components/UI/Footer.vue'
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background: #000;
  color: #fff;
  font-family: 'Segoe UI', sans-serif;
}

/* контейнер */
.container {
  max-width: 1200px;
  margin: auto;
  padding: 20px;
}

/* красивые кнопки */
button {
  background: white;
  color: black;
  border: none;
  padding: 10px 20px;
  cursor: pointer;
  border-radius: 8px;
  transition: 0.3s;
}

button:hover {
  background: #444;
  color: white;
}

/* инпут */
input {
  padding: 10px;
  border-radius: 8px;
  border: none;
  margin: 10px 0;
  width: 100%;
}
</style>