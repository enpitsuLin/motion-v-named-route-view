<script setup lang="ts">
import { motion } from 'motion-v'
import { useRoute } from 'vue-router';
const route = useRoute()
</script>

<template>
  <nav style="position:sticky;top:10px;border:solid 1px gray;padding:16px">
    <router-link to="/">Home</router-link> |
    <router-link to="/about">About</router-link>
    <motion.img v-if="route.path !== '/'" layout-id="image" src="https://picsum.photos/200" width="200" height="2000"
      style="height:20px;width:20px" />
  </nav>
  <main style="border:solid 1px gray;padding:16px;margin-top: 10px;">
    <router-view name="banner" />
    <router-view />
  </main>
</template>
