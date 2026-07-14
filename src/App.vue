<template>
  <div class="dark h-full bg-background text-foreground">
    <router-view />
    <Toaster />
  </div>
</template>

<script setup lang="ts">
  import { Toaster } from "vue-sonner";
</script>
