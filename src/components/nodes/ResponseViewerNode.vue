<script setup lang="ts">
  import { useNodeState } from "@/composables/useNodeState";
  import { Handle, Position } from "@vue-flow/core";
  import { computed } from "vue";
  import type { NodeProps } from "@vue-flow/core";

  const props = defineProps<NodeProps>();
  const inputValueRef = computed(() => props.data?.inputValue);
  const { signalState, ringClass, glowClass, isPulsing } = useNodeState(inputValueRef);

  const payload = computed(() => {
    const iv = props.data.inputValue;
    if (!iv || typeof iv !== "object") return null;
    return iv as {
      request?: { method: string; url: string };
      response?: unknown;
      status?: number;
      duration?: number;
    };
  });

  const hasData = computed(() => !!payload.value);

  const methodColor = computed(() => {
    const m = payload.value?.request?.method ?? "";
    if (m === "GET") return "text-green-400";
    if (m === "POST") return "text-blue-400";
    if (m === "PUT") return "text-yellow-400";
    if (m === "DELETE") return "text-red-400";
    return "text-purple-400";
  });

  const formattedBody = computed(() => {
    const body = payload.value?.response;
    if (body === null || body === undefined) return null;
    try {
      const raw = JSON.stringify(body, null, 2);
      return raw
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/("[^"]+")(?=\s*:)/g, '<span class="text-blue-400">$1</span>')
        .replace(/:\s*("[^"]*")/g, ': <span class="text-amber-300">$1</span>')
        .replace(/:\s*(-?\d+\.?\d*)/g, ': <span class="text-purple-400">$1</span>')
        .replace(/:\s*(true|false)/g, ': <span class="text-green-400">$1</span>')
        .replace(/:\s*(null)/g, ': <span class="text-zinc-500">$1</span>');
    } catch {
      return String(body);
    }
  });

  const urlShort = computed(() => {
    const u = payload.value?.request?.url ?? "";
    try {
      return new URL(u).pathname;
    } catch {
      return u;
    }
  });
</script>

<template>
  <div
    class="bg-background w-72 rounded-lg shadow-lg transition-all duration-300"
    :class="[ringClass, glowClass, { 'node-signal-in': isPulsing }]"
  >
    <Handle
      type="target"
      :position="Position.Left"
      :class="signalState === 'active' ? 'bg-green-500!' : 'bg-zinc-500!'"
    />

    <!-- Header -->
    <div
      class="flex items-center justify-between rounded-t-lg border-b border-zinc-800 bg-zinc-900/60 px-3 py-2"
    >
      <div class="flex items-center gap-1.5">
        <i class="i-lucide-arrow-down-left text-sm text-zinc-400"></i>
        <span class="text-xs font-semibold text-zinc-300">{{ data.label || "API Endpoint" }}</span>
      </div>
      <div
        class="h-2 w-2 rounded-full transition-colors duration-300"
        :class="signalState === 'active' ? 'bg-green-500' : 'bg-zinc-600'"
      ></div>
    </div>

    <!-- Idle state -->
    <div v-if="!hasData" class="py-6 text-center text-[10px] text-zinc-600">
      <i class="i-lucide-wifi text-xl"></i>
      <p class="mt-1.5">Waiting for incoming request…</p>
    </div>

    <!-- Received request pill -->
    <div v-if="hasData" class="space-y-0">
      <div class="flex items-center gap-2 bg-zinc-900/30 px-3 py-2">
        <span
          class="shrink-0 rounded px-1.5 py-0.5 text-[9px] font-bold"
          :class="[methodColor, 'bg-zinc-800']"
        >
          {{ payload?.request?.method }}
        </span>
        <span class="truncate font-mono text-[9px] text-zinc-400">{{ urlShort }}</span>
        <span
          v-if="payload?.status"
          class="ml-auto shrink-0 text-[9px] font-semibold"
          :class="(payload.status ?? 0) < 400 ? 'text-green-400' : 'text-red-400'"
        >
          {{ payload.status }}
        </span>
      </div>

      <!-- Response body served -->
      <div class="border-t border-zinc-800">
        <div class="flex items-center gap-1 bg-zinc-900/40 px-3 py-1.5">
          <i class="i-lucide-braces text-[10px] text-zinc-500"></i>
          <span class="text-[9px] font-medium tracking-wider text-zinc-500 uppercase"
            >Served Response</span
          >
        </div>
        <div class="max-h-48 overflow-auto bg-zinc-950/70 px-3 py-2">
          <pre
            v-if="formattedBody"
            class="font-mono text-[10px] leading-relaxed"
            v-html="formattedBody"
          />
          <span v-else class="text-[10px] text-zinc-600">null</span>
        </div>
      </div>
    </div>

    <Handle type="source" :position="Position.Right" class="bg-zinc-500!" />
  </div>
</template>
