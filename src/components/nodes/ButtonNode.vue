<script setup lang="ts">
  import { useNodeEmitter } from "@/composables/useNodeEmitter";
  import { Handle, Position } from "@vue-flow/core";
  import { Motion } from "motion-v";
  import { ref } from "vue";
  import type { NodeProps } from "@vue-flow/core";

  const props = defineProps<NodeProps>();
  const { emit } = useNodeEmitter(props.id);
  const isPulsing = ref(false);

  function onClick() {
    emit(true);
    isPulsing.value = true;
    setTimeout(() => {
      isPulsing.value = false;
    }, 500);
  }
</script>

<template>
  <Motion
    :while-tap="{ scale: 0.94 }"
    :while-hover="{ scale: 1.02 }"
    :transition="{ type: 'spring', stiffness: 500, damping: 28 }"
    class="bg-background flex flex-col items-center gap-2 rounded-lg p-3 shadow-lg transition-all duration-300"
    :class="
      isPulsing
        ? 'shadow-[0_0_14px_2px_rgba(34,197,94,0.35)] ring-2 ring-green-500'
        : 'ring-1 ring-zinc-600'
    "
  >
    <Handle type="target" :position="Position.Top" class="bg-zinc-500!" />

    <div class="text-muted-foreground text-xs font-medium">
      {{ data.label || "Button" }}
    </div>

    <UiButton :variant="data.variant || 'default'" :size="data.size || 'default'" @click="onClick">
      <i v-if="data.icon" :class="data.icon" class="mr-1"></i>
      {{ data.buttonText || "Click Me" }}
    </UiButton>

    <Handle
      type="source"
      :position="Position.Bottom"
      :class="isPulsing ? 'bg-green-500!' : 'bg-zinc-500!'"
    />
  </Motion>
</template>
