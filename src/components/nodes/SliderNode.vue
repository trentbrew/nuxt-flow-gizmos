<script setup lang="ts">
  import { useNodeEmitter } from "@/composables/useNodeEmitter";
  import { Handle, Position } from "@vue-flow/core";
  import { computed, ref, watch } from "vue";
  import type { NodeProps } from "@vue-flow/core";

  const props = defineProps<NodeProps>();
  const { emit } = useNodeEmitter(props.id);
  const value = ref<number[]>([props.data.defaultValue ?? 0]);
  const numericValue = computed(() => value.value[0] ?? 0);

  const isActive = computed(() => numericValue.value > 0);

  const ringClass = computed(() =>
    isActive.value
      ? "ring-2 ring-green-500 shadow-[0_0_12px_2px_rgba(34,197,94,0.25)]"
      : "ring-1 ring-zinc-600"
  );

  watch(numericValue, (val) => {
    emit(val);
  });
</script>

<template>
  <div
    class="bg-background w-56 rounded-lg p-3 shadow-lg transition-all duration-300"
    :class="ringClass"
  >
    <Handle type="target" :position="Position.Left" class="bg-zinc-500!" />

    <div class="space-y-3">
      <div class="flex items-center justify-between">
        <div class="text-muted-foreground text-xs font-medium">
          {{ data.label || "Slider" }}
        </div>
        <span
          class="rounded px-1.5 py-0.5 text-[10px] font-semibold tabular-nums transition-colors duration-200"
          :class="isActive ? 'bg-green-500/15 text-green-400' : 'text-muted-foreground bg-zinc-800'"
        >
          {{ numericValue }}
        </span>
      </div>

      <UiSlider
        v-model="value"
        :min="data.min ?? 0"
        :max="data.max ?? 100"
        :step="data.step ?? 1"
        show-tooltip
        class="nodrag"
      />

      <div class="flex justify-between text-[9px] text-zinc-600">
        <span>{{ data.min ?? 0 }}</span>
        <span>{{ data.max ?? 100 }}</span>
      </div>
    </div>

    <Handle
      type="source"
      :position="Position.Right"
      :class="isActive ? 'bg-green-500!' : 'bg-zinc-500!'"
    />
  </div>
</template>
