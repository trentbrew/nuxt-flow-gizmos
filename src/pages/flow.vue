<script setup lang="ts">
  import DataFlowEdge from "@/components/edges/DataFlowEdge.vue";
  import AlertNode from "@/components/nodes/AlertNode.vue";
  import BadgeNode from "@/components/nodes/BadgeNode.vue";
  import ButtonNode from "@/components/nodes/ButtonNode.vue";
  import HttpRequestNode from "@/components/nodes/HttpRequestNode.vue";
  import InputNode from "@/components/nodes/InputNode.vue";
  import ProgressNode from "@/components/nodes/ProgressNode.vue";
  import ResponseViewerNode from "@/components/nodes/ResponseViewerNode.vue";
  import SelectNode from "@/components/nodes/SelectNode.vue";
  import SliderNode from "@/components/nodes/SliderNode.vue";
  import SwitchNode from "@/components/nodes/SwitchNode.vue";
  import SpecialEdge from "@/components/SpecialEdge.vue";
  import SpecialNode from "@/components/SpecialNode.vue";
  import { Background } from "@vue-flow/background";
  import { useVueFlow, VueFlow } from "@vue-flow/core";
  import { onMounted, ref } from "vue";
  import type { Edge, Node } from "@vue-flow/core";

  // Demo dataflow canvas: reactive nodes wired together
  const nodes = ref<Node[]>([
    { id: "switch-1", type: "switch", position: { x: 80, y: 80 }, data: { label: "Power Switch" } },
    {
      id: "alert-1",
      type: "alert",
      position: { x: 380, y: 80 },
      data: { title: "Status Monitor", description: "Connect a node to see updates here" },
    },
    {
      id: "input-1",
      type: "input-field",
      position: { x: 80, y: 230 },
      data: { label: "Message", placeholder: "Type to send..." },
    },
    { id: "badges-1", type: "badges", position: { x: 380, y: 230 }, data: { label: "Live Badge" } },
    {
      id: "button-1",
      type: "button",
      position: { x: 80, y: 380 },
      data: { label: "Trigger", buttonText: "Send Pulse" },
    },
    {
      id: "alert-2",
      type: "alert",
      position: { x: 380, y: 380 },
      data: { title: "Event Log", description: "Waiting for trigger..." },
    },
    {
      id: "select-1",
      type: "select",
      position: { x: 80, y: 530 },
      data: {
        label: "Choose Option",
        options: [
          { label: "Low", value: "low" },
          { label: "Medium", value: "medium" },
          { label: "High", value: "high" },
        ],
      },
    },
    {
      id: "badges-2",
      type: "badges",
      position: { x: 380, y: 530 },
      data: { label: "Selected Value" },
    },
    {
      id: "slider-1",
      type: "slider",
      position: { x: 80, y: 670 },
      data: { label: "Intensity", defaultValue: 0 },
    },
    { id: "progress-1", type: "progress", position: { x: 380, y: 670 }, data: { label: "Level" } },
    {
      id: "http-1",
      type: "http-request",
      position: { x: 80, y: 820 },
      data: {
        label: "Server A",
        url: "https://jsonplaceholder.typicode.com/users/1",
        method: "GET",
      },
    },
    {
      id: "response-1",
      type: "response-viewer",
      position: { x: 420, y: 820 },
      data: { label: "Server B" },
    },
  ]);

  const edges = ref<Edge[]>([
    { id: "e-switch-alert", type: "data-flow", source: "switch-1", target: "alert-1" },
    { id: "e-input-badges", type: "data-flow", source: "input-1", target: "badges-1" },
    { id: "e-button-alert2", type: "data-flow", source: "button-1", target: "alert-2" },
    { id: "e-select-badges2", type: "data-flow", source: "select-1", target: "badges-2" },
    { id: "e-slider-progress", type: "data-flow", source: "slider-1", target: "progress-1" },
    { id: "e-http-response", type: "data-flow", source: "http-1", target: "response-1" },
  ]);

  // sidebar node types that can be dragged onto the canvas
  const nodeTypes = [
    { type: "input", label: "Input Node", icon: "i-lucide-arrow-right" },
    { type: "default", label: "Default Node", icon: "i-lucide-circle" },
    { type: "output", label: "Output Node", icon: "i-lucide-arrow-left" },
    { type: "special", label: "Special Node", icon: "i-lucide-star" },
    { type: "button", label: "UI Button", icon: "i-lucide-mouse-pointer-click" },
    { type: "input-field", label: "UI Input", icon: "i-lucide-form-input" },
    { type: "badges", label: "UI Badges", icon: "i-lucide-tags" },
    { type: "alert", label: "UI Alert", icon: "i-lucide-alert-triangle" },
    { type: "switch", label: "UI Switch", icon: "i-lucide-toggle-left" },
    { type: "select", label: "UI Select", icon: "i-lucide-chevron-down-square" },
    { type: "slider", label: "UI Slider", icon: "i-lucide-sliders-horizontal" },
    { type: "progress", label: "UI Progress", icon: "i-lucide-loader" },
    { type: "http-request", label: "HTTP Request", icon: "i-lucide-globe" },
    { type: "response-viewer", label: "Response Viewer", icon: "i-lucide-braces" },
  ];

  const { addNodes, addEdges, project, vueFlowRef } = useVueFlow();

  const sidebarOpen = ref(true);

  function onSidebarOpenChange(val: boolean) {
    sidebarOpen.value = val;
  }

  onMounted(() => {
    console.log("[Flow] Sidebar open state:", sidebarOpen.value);
    // Clear any stored sidebar state to ensure fresh render
    localStorage.removeItem("sidebar:state");
  });

  function onDragStart(event: globalThis.DragEvent, nodeType: string) {
    if (event.dataTransfer) {
      event.dataTransfer.setData("application/vueflow", nodeType);
      event.dataTransfer.effectAllowed = "move";
    }
  }

  const nodeDefaults: Record<string, Record<string, unknown>> = {
    button: { label: "Button Node", buttonText: "Click Me", variant: "default" },
    "input-field": { label: "Input Node", placeholder: "Type something..." },
    badges: { label: "Badge Node" },
    alert: { title: "Alert Node", description: "Connect a node to see updates here" },
    switch: { label: "Switch Node" },
    select: {
      label: "Select Node",
      options: [
        { label: "Option A", value: "a" },
        { label: "Option B", value: "b" },
      ],
    },
    slider: { label: "Slider Node", defaultValue: 0 },
    progress: { label: "Progress Node" },
    "http-request": {
      label: "HTTP Request",
      url: "https://jsonplaceholder.typicode.com/todos/1",
      method: "GET",
    },
    "response-viewer": { label: "Response" },
  };

  function onDrop(event: globalThis.DragEvent) {
    const type = event.dataTransfer?.getData("application/vueflow");
    if (!type || !vueFlowRef.value) return;

    const { left, top } = vueFlowRef.value.getBoundingClientRect();
    const position = project({
      x: event.clientX - left,
      y: event.clientY - top,
    });

    const newNode: Node = {
      id: `${Date.now()}`,
      type,
      position,
      data: nodeDefaults[type] ?? { label: `${type.charAt(0).toUpperCase() + type.slice(1)} Node` },
    };

    addNodes([newNode]);
  }

  function onDragOver(event: globalThis.DragEvent) {
    event.preventDefault();
    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = "move";
    }
  }

  function onConnect(connection: {
    source: string;
    target: string;
    sourceHandle?: string | null;
    targetHandle?: string | null;
  }) {
    const newEdge = {
      id: `e${connection.source}->${connection.target}`,
      type: "data-flow",
      source: connection.source,
      target: connection.target,
      sourceHandle: connection.sourceHandle ?? undefined,
      targetHandle: connection.targetHandle ?? undefined,
    };
    addEdges([newEdge]);
  }
</script>

<template>
  <UiSidebarProvider :open="sidebarOpen" @update:open="onSidebarOpenChange">
    <UiSidebar collapsible="icon">
      <UiSidebarHeader>
        <div class="flex items-center gap-2 font-bold">
          <i class="i-lucide-git-branch text-xl"></i>
          <span class="group-data-[collapsible=icon]:hidden"> Flow Editor </span>
        </div>
      </UiSidebarHeader>

      <UiSidebarContent>
        <UiSidebarGroup>
          <UiSidebarGroupLabel>Draggable Nodes</UiSidebarGroupLabel>
          <UiSidebarGroupContent>
            <UiSidebarMenu>
              <UiSidebarMenuItem v-for="nodeType in nodeTypes" :key="nodeType.type">
                <UiSidebarMenuButton
                  :tooltip="nodeType.label"
                  draggable="true"
                  @dragstart="(event) => onDragStart(event, nodeType.type)"
                >
                  <i :class="nodeType.icon"></i>
                  <span>{{ nodeType.label }}</span>
                </UiSidebarMenuButton>
              </UiSidebarMenuItem>
            </UiSidebarMenu>
          </UiSidebarGroupContent>
        </UiSidebarGroup>

        <UiSidebarGroup>
          <UiSidebarGroupLabel>Quick Actions</UiSidebarGroupLabel>
          <UiSidebarGroupContent>
            <UiSidebarMenu>
              <UiSidebarMenuItem>
                <UiSidebarMenuButton tooltip="Clear Canvas">
                  <i class="i-lucide-trash-2"></i>
                  <span>Clear Canvas</span>
                </UiSidebarMenuButton>
              </UiSidebarMenuItem>
              <UiSidebarMenuItem>
                <UiSidebarMenuButton tooltip="Fit View">
                  <i class="i-lucide-maximize"></i>
                  <span>Fit View</span>
                </UiSidebarMenuButton>
              </UiSidebarMenuItem>
            </UiSidebarMenu>
          </UiSidebarGroupContent>
        </UiSidebarGroup>
      </UiSidebarContent>

      <UiSidebarFooter>
        <UiSidebarMenuButton size="sm" tooltip="Settings">
          <i class="i-lucide-settings"></i>
          <span class="group-data-[collapsible=icon]:hidden"> Settings </span>
        </UiSidebarMenuButton>
      </UiSidebarFooter>
    </UiSidebar>

    <main class="flex flex-1 flex-col overflow-hidden">
      <header class="border-border border-b p-4">
        <div class="flex items-center justify-between">
          <h1 class="text-xl font-semibold">Flow Canvas</h1>
          <UiSidebarTrigger />
        </div>
      </header>
      <div class="flex-1 overflow-hidden">
        <VueFlow
          class="dark h-full w-full"
          :default-zoom="0.8"
          :min-zoom="0.2"
          :max-zoom="4"
          :pan-on-drag="true"
          :zoom-on-scroll="true"
          :pan-on-scroll="true"
          :pan-on-scroll-speed="0.5"
          :zoom-on-pinch="true"
          :zoom-on-double-click="true"
          :prevent-scrolling="true"
          :fit-view-on-init="true"
          :snap-to-grid="true"
          :snap-grid="[15, 15]"
          :select-nodes-on-drag="false"
          :nodes="nodes"
          :edges="edges"
          @drop="onDrop"
          @dragover="onDragOver"
          @connect="onConnect"
        >
          <Background pattern-color="#888" :gap="16" :size="1" />
          <!-- bind your custom node type to a component by using slots, slot names are always `node-<type>` -->
          <template #node-special="specialNodeProps">
            <SpecialNode v-bind="specialNodeProps" />
          </template>

          <template #node-button="buttonNodeProps">
            <ButtonNode v-bind="buttonNodeProps" />
          </template>

          <template #node-input-field="inputNodeProps">
            <InputNode v-bind="inputNodeProps" />
          </template>

          <template #node-badges="badgesNodeProps">
            <BadgeNode v-bind="badgesNodeProps" />
          </template>

          <template #node-alert="alertNodeProps">
            <AlertNode v-bind="alertNodeProps" />
          </template>

          <template #node-switch="switchNodeProps">
            <SwitchNode v-bind="switchNodeProps" />
          </template>

          <template #node-select="selectNodeProps">
            <SelectNode v-bind="selectNodeProps" />
          </template>

          <template #node-slider="sliderNodeProps">
            <SliderNode v-bind="sliderNodeProps" />
          </template>

          <template #node-progress="progressNodeProps">
            <ProgressNode v-bind="progressNodeProps" />
          </template>

          <template #node-http-request="httpNodeProps">
            <HttpRequestNode v-bind="httpNodeProps" />
          </template>

          <template #node-response-viewer="responseNodeProps">
            <ResponseViewerNode v-bind="responseNodeProps" />
          </template>

          <template #edge-data-flow="dataFlowEdgeProps">
            <DataFlowEdge v-bind="dataFlowEdgeProps" />
          </template>

          <template #edge-special="specialEdgeProps">
            <SpecialEdge v-bind="specialEdgeProps" />
          </template>
        </VueFlow>
      </div>
    </main>
  </UiSidebarProvider>
</template>
