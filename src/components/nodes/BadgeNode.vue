<script setup lang="ts">
  import { useNodeState } from "@/composables/useNodeState";
  import { Handle, Position } from "@vue-flow/core";
  import { computed } from "vue";
  import type { NodeProps } from "@vue-flow/core";

  const props = defineProps<NodeProps>();
  const inputValueRef = computed(() => props.data?.inputValue);
  const { signalState, ringClass, glowClass, isPulsing } = useNodeState(inputValueRef);

  const defaultBadges = [
    { text: "New", variant: "default" },
    { text: "Featured", variant: "secondary" },
    { text: "Alert", variant: "destructive" },
    { text: "Draft", variant: "outline" },
  ];

  const displayBadges = computed(() => {
    const iv = props.data.inputValue;
    if (iv === undefined || iv === null) return props.data.badges || defaultBadges;
    if (typeof iv === "boolean") {
      return [{ text: iv ? "Active" : "Inactive", variant: iv ? "default" : "destructive" }];
    }
    if (typeof iv === "string") {
      return iv ? [{ text: iv, variant: "default" }] : props.data.badges || defaultBadges;
    }
    if (typeof iv === "number") {
      return [{ text: String(iv), variant: "default" }];
    }
    return props.data.badges || defaultBadges;
  });
</script>

<template>
  <div
    class="bg-background rounded-lg p-3 shadow-lg transition-all duration-300"
    :class="[ringClass, glowClass, { 'node-signal-in': isPulsing }]"
  >
    <Handle
      type="target"
      :position="Position.Top"
      :class="
        signalState === 'active'
          ? 'bg-green-500!'
          : signalState === 'stopped'
            ? 'bg-red-500!'
            : 'bg-zinc-500!'
      "
    />

    <div class="mb-2 text-center text-xs font-medium">
      {{ data.label || "Badges" }}
    </div>

    <div class="flex flex-wrap items-center justify-center gap-1.5">
      <UiBadge
        v-for="(badge, i) in displayBadges"
        :key="i"
        :variant="badge.variant"
        class="text-[10px] transition-all duration-300"
      >
        {{ badge.text }}
      </UiBadge>
    </div>

    <Handle type="source" :position="Position.Bottom" class="bg-zinc-500!" />
  </div>
</template>
