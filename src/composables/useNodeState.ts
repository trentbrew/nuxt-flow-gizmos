import { computed, ref, watch } from "vue";
import type { Ref } from "vue";

export type SignalState = "active" | "stopped" | "idle";

export function useNodeState(inputValue: Ref<unknown>) {
  const isPulsing = ref(false);

  const signalState = computed<SignalState>(() => {
    const iv = inputValue.value;
    if (iv === undefined || iv === null) return "idle";
    if (iv === false) return "stopped";
    if (iv === true) return "active";
    if (typeof iv === "string") return iv.length > 0 ? "active" : "idle";
    if (typeof iv === "number") return iv > 0 ? "active" : "idle";
    return "idle";
  });

  const ringClass = computed(() => {
    switch (signalState.value) {
      case "active":
        return "ring-2 ring-green-500";
      case "stopped":
        return "ring-2 ring-red-500";
      default:
        return "ring-1 ring-zinc-600";
    }
  });

  const glowClass = computed(() => {
    if (isPulsing.value) {
      switch (signalState.value) {
        case "active":
          return "shadow-[0_0_12px_2px_rgba(34,197,94,0.5)]";
        case "stopped":
          return "shadow-[0_0_12px_2px_rgba(239,68,68,0.5)]";
        default:
          return "";
      }
    }
    return "";
  });

  const handleColor = computed(() => {
    switch (signalState.value) {
      case "active":
        return "bg-green-500!";
      case "stopped":
        return "bg-red-500!";
      default:
        return "bg-zinc-500!";
    }
  });

  watch(inputValue, (val, old) => {
    if (val !== old && val !== undefined) {
      isPulsing.value = true;
      setTimeout(() => {
        isPulsing.value = false;
      }, 600);
    }
  });

  function triggerPulse() {
    isPulsing.value = true;
    setTimeout(() => {
      isPulsing.value = false;
    }, 600);
  }

  return { signalState, ringClass, glowClass, handleColor, isPulsing, triggerPulse };
}
