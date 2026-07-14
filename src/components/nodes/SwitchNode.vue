<script setup lang="ts">
  import { useNodeEmitter } from "@/composables/useNodeEmitter";
  import { Handle, Position } from "@vue-flow/core";
  import { Motion } from "motion-v";
  import { computed, ref, watch } from "vue";
  import type { NodeProps } from "@vue-flow/core";

  const props = defineProps<NodeProps>();
  const { emitPersistent } = useNodeEmitter(props.id);
  const isChecked = ref(false);
  const isSnapping = ref(false);

  const ringClass = computed(() =>
    isChecked.value
      ? "ring-2 ring-green-500 shadow-[0_0_14px_2px_rgba(34,197,94,0.3)]"
      : "ring-2 ring-red-500 shadow-[0_0_10px_2px_rgba(239,68,68,0.2)]"
  );

  watch(isChecked, (val) => {
    emitPersistent(val, val);
    isSnapping.value = true;
    setTimeout(() => {
      isSnapping.value = false;
    }, 250);
  });
</script>

<template>
  <Motion
    :while-tap="{ scale: 0.97 }"
    :transition="{ type: 'spring', stiffness: 500, damping: 30 }"
    class="bg-background flex items-center gap-3 rounded-lg p-3 shadow-lg transition-all duration-300"
    :class="[ringClass, { 'node-snap': isSnapping }]"
  >
    <Handle type="target" :position="Position.Left" class="bg-zinc-500!" />

    <div class="flex items-center gap-2">
      <UiSwitch v-model="isChecked" :disabled="data.disabled" />
      <span class="text-sm font-medium">{{ data.label || "Toggle" }}</span>
    </div>

    <UiBadge
      :variant="isChecked ? 'default' : 'destructive'"
      class="ml-2 text-[10px] transition-colors duration-200"
    >
      {{ isChecked ? "On" : "Off" }}
    </UiBadge>

    <Handle
      type="source"
      :position="Position.Right"
      :class="isChecked ? 'bg-green-500!' : 'bg-red-500!'"
    />
  </Motion>
</template>
