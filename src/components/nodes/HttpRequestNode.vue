<script setup lang="ts">
  import { useNodeEmitter } from "@/composables/useNodeEmitter";
  import { Handle, Position } from "@vue-flow/core";
  import { Motion } from "motion-v";
  import { computed, ref } from "vue";
  import type { NodeProps } from "@vue-flow/core";

  type RequestStatus = "idle" | "loading" | "success" | "error";

  const props = defineProps<NodeProps>();
  const { emit } = useNodeEmitter(props.id);

  const url = ref<string>(props.data.url ?? "https://jsonplaceholder.typicode.com/todos/1");
  const method = ref<string>(props.data.method ?? "GET");
  const status = ref<RequestStatus>("idle");
  const statusCode = ref<number | null>(null);
  const duration = ref<number | null>(null);
  const responseData = ref<unknown>(null);

  const methods = ["GET", "POST", "PUT", "DELETE", "PATCH"];

  const ringClass = computed(() => {
    switch (status.value) {
      case "loading":
        return "ring-2 ring-yellow-400 shadow-[0_0_14px_2px_rgba(250,204,21,0.3)]";
      case "success":
        return "ring-2 ring-green-500 shadow-[0_0_14px_2px_rgba(34,197,94,0.3)]";
      case "error":
        return "ring-2 ring-red-500 shadow-[0_0_14px_2px_rgba(239,68,68,0.3)]";
      default:
        return "ring-1 ring-zinc-600";
    }
  });

  type BadgeVariant = "default" | "secondary" | "destructive" | "outline";
  const statusBadge = computed<{ text: string; variant: BadgeVariant }>(() => {
    switch (status.value) {
      case "loading":
        return { text: "···", variant: "secondary" };
      case "success":
        return { text: `${statusCode.value} OK`, variant: "default" };
      case "error":
        return { text: `${statusCode.value ?? "ERR"}`, variant: "destructive" };
      default:
        return { text: "idle", variant: "outline" };
    }
  });

  const methodColor = computed(() => {
    const m = method.value;
    if (m === "GET") return "text-green-400";
    if (m === "POST") return "text-blue-400";
    if (m === "PUT") return "text-yellow-400";
    if (m === "DELETE") return "text-red-400";
    return "text-purple-400";
  });

  const formattedResponse = computed(() => {
    if (!responseData.value) return null;
    try {
      const raw = JSON.stringify(responseData.value, null, 2);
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
      return String(responseData.value);
    }
  });

  async function sendRequest() {
    if (status.value === "loading") return;
    status.value = "loading";
    statusCode.value = null;
    duration.value = null;
    responseData.value = null;
    const start = Date.now();

    try {
      const res = await fetch(url.value, { method: method.value });
      statusCode.value = res.status;
      duration.value = Date.now() - start;

      const contentType = res.headers.get("content-type") ?? "";
      const data = contentType.includes("application/json") ? await res.json() : await res.text();

      responseData.value = data;
      status.value = res.ok ? "success" : "error";

      emit({
        request: { method: method.value, url: url.value },
        response: data,
        status: statusCode.value,
        duration: duration.value,
      });
    } catch (e) {
      duration.value = Date.now() - start;
      status.value = "error";
      emit({
        request: { method: method.value, url: url.value },
        response: null,
        status: 0,
        duration: duration.value,
      });
    }
  }
</script>

<template>
  <Motion
    :while-tap="{ scale: 0.985 }"
    :transition="{ type: 'spring', stiffness: 400, damping: 25 }"
    class="bg-background w-72 rounded-lg shadow-lg transition-all duration-300"
    :class="ringClass"
  >
    <Handle type="target" :position="Position.Left" class="bg-zinc-500!" />

    <!-- Header -->
    <div
      class="flex items-center justify-between rounded-t-lg border-b border-zinc-800 bg-zinc-900/60 px-3 py-2"
    >
      <div class="flex items-center gap-1.5">
        <i class="i-lucide-arrow-up-right text-sm text-zinc-400"></i>
        <span class="text-xs font-semibold text-zinc-300">{{ data.label || "HTTP Request" }}</span>
      </div>
      <UiBadge :variant="statusBadge.variant" class="text-[9px] tabular-nums">
        {{ statusBadge.text }}
      </UiBadge>
    </div>

    <!-- Request form -->
    <div class="space-y-2 p-3">
      <div class="flex items-center gap-1.5">
        <select
          v-model="method"
          class="nodrag h-7 rounded border border-zinc-700 bg-zinc-900 px-1.5 text-[10px] font-bold transition-colors focus:outline-none"
          :class="methodColor"
        >
          <option v-for="m in methods" :key="m" :value="m">{{ m }}</option>
        </select>
        <input
          v-model="url"
          class="nodrag h-7 min-w-0 flex-1 rounded border border-zinc-700 bg-zinc-900 px-2 font-mono text-[10px] text-zinc-300 placeholder:text-zinc-600 focus:ring-1 focus:ring-zinc-500 focus:outline-none"
          placeholder="https://..."
        />
      </div>

      <div class="flex items-center justify-between gap-2">
        <UiButton
          size="sm"
          class="nodrag h-7 flex-1 text-xs"
          :disabled="status === 'loading'"
          @click="sendRequest"
        >
          <i v-if="status === 'loading'" class="i-lucide-loader-2 mr-1 animate-spin"></i>
          <i v-else class="i-lucide-send mr-1"></i>
          {{ status === "loading" ? "Sending…" : "Send" }}
        </UiButton>
        <span v-if="duration !== null" class="text-[9px] text-zinc-500 tabular-nums">
          {{ duration }}ms
        </span>
      </div>
    </div>

    <!-- Response panel (shown after request) -->
    <div v-if="responseData !== null" class="border-t border-zinc-800">
      <div class="flex items-center justify-between bg-zinc-900/40 px-3 py-1.5">
        <div class="flex items-center gap-1">
          <i class="i-lucide-arrow-down-left text-[10px] text-zinc-500"></i>
          <span class="text-[9px] font-medium tracking-wider text-zinc-500 uppercase"
            >Response</span
          >
        </div>
        <span
          class="text-[9px] font-semibold"
          :class="status === 'success' ? 'text-green-400' : 'text-red-400'"
        >
          {{ statusCode }}
        </span>
      </div>
      <div class="max-h-44 overflow-auto bg-zinc-950/70 px-3 py-2">
        <pre class="font-mono text-[10px] leading-relaxed" v-html="formattedResponse" />
      </div>
    </div>

    <Handle
      type="source"
      :position="Position.Right"
      :class="
        status === 'success' ? 'bg-green-500!' : status === 'error' ? 'bg-red-500!' : 'bg-zinc-500!'
      "
    />
  </Motion>
</template>
