<script setup lang="ts">
  import { Handle, Position } from "@vue-flow/core";
  import { computed } from "vue";
  import type { NodeProps } from "@vue-flow/core";
  import { useNodeState } from "@/composables/useNodeState";

  const props = defineProps<NodeProps>();
  const inputValueRef = computed(() => props.data?.inputValue);
  const { ringClass, glowClass, isPulsing } = useNodeState(inputValueRef);

  const progressValue = computed(() => {
    const iv = props.data.inputValue;
    if (typeof iv === "number") return Math.min(100, Math.max(0, iv));
    if (iv === true) return 100;
    if (iv === false) return 0;
    return 0;
  });

  const barColor = computed(() => {
    const v = progressValue.value;
    if (v === 0) return "bg-zinc-600";
    if (v < 40) return "bg-red-500";
    if (v < 70) return "bg-yellow-500";
    return "bg-green-500";
  });

  const barGlow = computed(() => {
    const v = progressValue.value;
    if (v === 0) return "";
    if (v < 40) return "shadow-[0_0_6px_rgba(239,68,68,0.6)]";
    if (v < 70) return "shadow-[0_0_6px_rgba(234,179,8,0.6)]";
    return "shadow-[0_0_6px_rgba(34,197,94,0.6)]";
  });
</script>

<template>
  <div
    class="w-56 rounded-lg bg-background p-3 shadow-lg transition-all duration-300"
    :class="[ringClass, glowClass, { 'node-signal-in': isPulsing }]"
  >
    <Handle
      type="target"
      :position="Position.Left"
      class="bg-zinc-500!"
    />

    <div class="space-y-2">
      <div class="flex items-center justify-between">
        <div class="text-muted-foreground text-xs font-medium">
          {{ data.label || 'Progress' }}
        </div>
        <span
          class="text-[10px] font-semibold tabular-nums transition-colors duration-300"
          :class="progressValue > 0 ? 'text-foreground' : 'text-muted-foreground'"
        >
          {{ progressValue }}%
        </span>
      </div>

      <div class="h-2.5 w-full overflow-hidden rounded-full bg-zinc-800">
        <div
          class="h-full rounded-full transition-all duration-500 ease-out"
          :class="[barColor, barGlow]"
          :style="{ width: `${progressValue}%` }"
        ></div>
      </div>
    </div>

    <Handle
      type="source"
      :position="Position.Right"
      class="bg-zinc-500!"
    />
  </div>
</template>
