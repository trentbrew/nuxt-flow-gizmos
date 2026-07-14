<script setup lang="ts">
  import { Handle, Position } from "@vue-flow/core";
  import { computed, ref, watch } from "vue";
  import type { NodeProps } from "@vue-flow/core";
  import { useNodeEmitter } from "@/composables/useNodeEmitter";

  const props = defineProps<NodeProps>();
  const { emit } = useNodeEmitter(props.id);
  const selected = ref("");

  const options = computed<{ label: string; value: string }[]>(
    () =>
      props.data.options ?? [
        { label: "Option A", value: "option-a" },
        { label: "Option B", value: "option-b" },
        { label: "Option C", value: "option-c" },
      ],
  );

  const hasSelection = computed(() => selected.value !== "");

  watch(selected, (val) => {
    if (val) emit(val);
  });
</script>

<template>
  <div
    class="w-52 rounded-lg bg-background p-3 shadow-lg transition-all duration-300"
    :class="hasSelection
      ? 'ring-2 ring-green-500 shadow-[0_0_12px_2px_rgba(34,197,94,0.25)]'
      : 'ring-1 ring-zinc-600'"
  >
    <Handle
      type="target"
      :position="Position.Left"
      class="bg-zinc-500!"
    />

    <div class="space-y-2">
      <div class="text-muted-foreground text-xs font-medium">
        {{ data.label || 'Select' }}
      </div>
      <UiNativeSelect
        v-model="selected"
        class="h-8 text-xs"
      >
        <option
          value=""
          disabled
        >
          {{ data.placeholder || 'Choose...' }}
        </option>
        <option
          v-for="opt in options"
          :key="opt.value"
          :value="opt.value"
        >
          {{ opt.label }}
        </option>
      </UiNativeSelect>
      <div
        v-if="hasSelection"
        class="flex items-center gap-1"
      >
        <span class="h-1.5 w-1.5 rounded-full bg-green-500"></span>
        <span class="text-muted-foreground text-[10px]">{{ selected }}</span>
      </div>
    </div>

    <Handle
      type="source"
      :position="Position.Right"
      :class="hasSelection ? 'bg-green-500!' : 'bg-zinc-500!'"
    />
  </div>
</template>
