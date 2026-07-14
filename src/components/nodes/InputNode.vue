<script setup lang="ts">
  import { useNodeEmitter } from "@/composables/useNodeEmitter";
  import { Handle, Position } from "@vue-flow/core";
  import { computed, ref, watch } from "vue";
  import type { NodeProps } from "@vue-flow/core";

  const props = defineProps<NodeProps>();
  const { emit } = useNodeEmitter(props.id);
  const inputValue = ref("");

  const hasContent = computed(() => inputValue.value.length > 0);

  watch(inputValue, (val) => {
    emit(val);
  });
</script>

<template>
  <div
    class="bg-background w-56 rounded-lg p-3 shadow-lg transition-all duration-300"
    :class="
      hasContent
        ? 'shadow-[0_0_12px_2px_rgba(34,197,94,0.25)] ring-2 ring-green-500'
        : 'ring-1 ring-zinc-600'
    "
  >
    <Handle type="target" :position="Position.Left" class="bg-zinc-500!" />

    <div class="space-y-2">
      <UiLabel v-if="data.label" class="text-xs">
        {{ data.label }}
      </UiLabel>
      <UiInput
        v-model="inputValue"
        :placeholder="data.placeholder || 'Type something...'"
        class="h-8 text-xs"
      />
      <div v-if="data.description" class="text-muted-foreground text-[10px]">
        {{ data.description }}
      </div>
    </div>

    <Handle
      type="source"
      :position="Position.Right"
      :class="hasContent ? 'bg-green-500!' : 'bg-zinc-500!'"
    />
  </div>
</template>
