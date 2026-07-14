import { useVueFlow } from "@vue-flow/core";

export function useNodeEmitter(sourceId: string) {
  const { edges, findNode } = useVueFlow();

  function emit(value: unknown) {
    edges.value
      .filter((e) => e.source === sourceId)
      .forEach((e) => {
        e.animated = true;
        e.data = { ...e.data, lastValue: value, pulseKey: (e.data?.pulseKey ?? 0) + 1 };
        setTimeout(() => {
          e.animated = false;
        }, 800);
        const node = findNode(e.target);
        if (node) {
          node.data = { ...node.data, inputValue: value };
        }
      });
  }

  function emitPersistent(value: unknown, active: boolean) {
    edges.value
      .filter((e) => e.source === sourceId)
      .forEach((e) => {
        e.animated = active;
        e.data = { ...e.data, lastValue: value };
        const node = findNode(e.target);
        if (node) {
          node.data = { ...node.data, inputValue: value };
        }
      });
  }

  return { emit, emitPersistent };
}
