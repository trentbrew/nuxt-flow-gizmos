<script setup lang="ts">
import { BaseEdge, EdgeLabelRenderer, getBezierPath, type EdgeProps } from "@vue-flow/core";
import { computed } from "vue";

const props = defineProps<EdgeProps>();

const pathResult = computed(() => getBezierPath(props));

const particleColor = computed(() => {
  const lv = props.data?.lastValue;
  if (lv === true) return "#22c55e";
  if (lv === false) return "#ef4444";
  if (typeof lv === "string" || typeof lv === "number") return "#a855f7";
  return "#71717a";
});

const strokeColor = computed(() => {
  if (!props.animated) return undefined;
  return particleColor.value;
});

const isPersistent = computed(() => props.data?.lastValue === true);

const particleKey = computed(() => `${props.data?.pulseKey ?? 0}-${props.animated}`);
</script>

<script lang="ts">
export default { inheritAttrs: false };
</script>

<template>
  <BaseEdge
    :id="id"
    :path="pathResult[0]"
    :style="{
      stroke: strokeColor,
      strokeWidth: animated ? 2 : 1.5,
      filter: animated ? `drop-shadow(0 0 3px ${particleColor})` : undefined,
      transition: 'stroke 0.3s ease, stroke-width 0.3s ease',
    }"
  />

  <!-- Traveling particle (SVG context) -->
  <circle
    v-if="animated && data?.lastValue !== false"
    :key="particleKey"
    r="5"
    :fill="particleColor"
    opacity="0.92"
    :filter="`drop-shadow(0 0 5px ${particleColor})`"
  >
    <animateMotion
      :dur="isPersistent ? '1.1s' : '0.65s'"
      :repeatCount="isPersistent ? 'indefinite' : '1'"
      :path="pathResult[0]"
      calcMode="spline"
      keyTimes="0;1"
      keySplines="0.42 0 0.58 1"
    />
  </circle>

  <!-- Value label at midpoint for non-boolean signals -->
  <EdgeLabelRenderer>
    <div
      v-if="animated && data?.lastValue !== undefined && data?.lastValue !== true && data?.lastValue !== false"
      :style="{
        pointerEvents: 'none',
        position: 'absolute',
        transform: `translate(-50%, -50%) translate(${pathResult[1]}px, ${pathResult[2]}px)`,
        zIndex: 10,
      }"
      class="nodrag nopan"
    >
      <span
        class="rounded-full px-2 py-0.5 text-[9px] font-semibold text-white shadow-md"
        :style="{ backgroundColor: particleColor }"
      >
        {{ data.lastValue }}
      </span>
    </div>
  </EdgeLabelRenderer>
</template>
