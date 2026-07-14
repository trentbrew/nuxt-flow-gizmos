<script setup lang="ts">
  import { Handle, Position } from "@vue-flow/core";
  import { computed } from "vue";
  import type { NodeProps } from "@vue-flow/core";

  const props = defineProps<NodeProps>();

  const x = computed(() => `${Math.round(props.position.x)}px`);
  const y = computed(() => `${Math.round(props.position.y)}px`);

  const statusColor = computed(() => {
    if (props.data.status === "error") return "bg-red-500";
    if (props.data.status === "success") return "bg-green-500";
    return "bg-blue-500";
  });
</script>

<template>
  <UiCard class="w-48 border-2 shadow-lg">
    <UiCardHeader class="space-y-1 p-3">
      <div class="flex items-center justify-between">
        <UiCardTitle class="text-sm">{{ data.label }}</UiCardTitle>
        <UiBadge v-if="data.status" variant="secondary" :class="statusColor">
          {{ data.status }}
        </UiBadge>
      </div>
      <UiCardDescription v-if="data.description" class="text-xs">
        {{ data.description }}
      </UiCardDescription>
    </UiCardHeader>

    <UiCardContent class="p-3 pt-0">
      <div class="text-muted-foreground flex items-center gap-1 text-xs">
        <i class="i-lucide-map-pin h-3 w-3"></i>
        <span>{{ x }}, {{ y }}</span>
      </div>
      <div v-if="data.hello" class="mt-2 text-xs">
        <UiChip>{{ data.hello }}</UiChip>
      </div>
    </UiCardContent>

    <UiCardFooter v-if="data.actions" class="flex gap-2 p-3 pt-0">
      <UiButton
        v-for="action in data.actions"
        :key="action"
        size="sm"
        variant="outline"
        class="h-6 text-xs"
      >
        {{ action }}
      </UiButton>
    </UiCardFooter>

    <Handle type="target" :position="Position.Top" class="!bg-blue-500" />
    <Handle type="source" :position="Position.Bottom" class="!bg-green-500" />
  </UiCard>
</template>
