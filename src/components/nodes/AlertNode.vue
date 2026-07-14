<script setup lang="ts">
  import { useNodeState } from "@/composables/useNodeState";
  import { Handle, Position } from "@vue-flow/core";
  import { computed } from "vue";
  import type { NodeProps } from "@vue-flow/core";

  const props = defineProps<NodeProps>();
  const inputValueRef = computed(() => props.data?.inputValue);
  const { signalState, ringClass, glowClass, isPulsing } = useNodeState(inputValueRef);

  const alertVariant = computed(() => {
    if (signalState.value === "active") return "default";
    if (signalState.value === "stopped") return "destructive";
    return props.data.variant || "default";
  });

  const dynamicDescription = computed(() => {
    const iv = props.data.inputValue;
    if (typeof iv === "string" && iv) return iv;
    if (iv === true) return "Active signal received";
    if (iv === false) return "Signal stopped";
    return props.data.description || "Connect a node to see updates here";
  });
</script>

<template>
  <div
    class="bg-background w-64 rounded-lg shadow-lg transition-all duration-300"
    :class="[ringClass, glowClass, { 'node-signal-in': isPulsing }]"
  >
    <Handle
      type="target"
      :position="Position.Left"
      :class="
        signalState === 'active'
          ? 'bg-green-500!'
          : signalState === 'stopped'
            ? 'bg-red-500!'
            : 'bg-zinc-500!'
      "
    />

    <UiAlert :variant="alertVariant" class="border-0 shadow-none">
      <i v-if="data.icon" :class="data.icon" class="h-4 w-4"></i>
      <i v-else class="i-lucide-terminal h-4 w-4"></i>
      <UiAlertTitle class="text-sm">
        {{ data.title || "Alert" }}
      </UiAlertTitle>
      <UiAlertDescription class="text-xs transition-all duration-200">
        {{ dynamicDescription }}
      </UiAlertDescription>
    </UiAlert>

    <Handle type="source" :position="Position.Right" class="bg-zinc-500!" />
  </div>
</template>
