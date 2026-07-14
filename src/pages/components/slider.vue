<template>
  <component-section
    id="slider"
    title="Slider"
    description="An input where the user selects a value from within a given range."
  >
    <div class="space-y-4">
      <ui-slider v-model="sliderValue" :max="100" :step="1" class="w-full" />
      <p class="text-muted-foreground text-sm">Value: {{ sliderValue }}</p>
    </div>
  </component-section>
</template>

<script setup lang="ts">
  const sliderValue = ref([50]);
</script>
