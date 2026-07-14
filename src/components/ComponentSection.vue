<template>
  <section :id="id" class="scroll-mt-20 space-y-4">
    <div class="space-y-2">
      <ui-heading size="h3">{{ title }}</ui-heading>
      <p v-if="description" class="text-muted-foreground text-sm">{{ description }}</p>
    </div>
    <div
      class="bg-muted/50 border-border relative rounded-lg border p-6"
      :class="{ 'grid gap-4': grid }"
    >
      <slot />
    </div>
    <ui-separator />
  </section>
</template>

<script setup lang="ts">
  defineProps<{
    id: string;
    title: string;
    description?: string;
    grid?: boolean;
  }>();
</script>
