import { type RouteRecordRaw } from "vue-router";

import ComponentsLayout from "./pages/components.vue";
import ComponentsIndex from "./pages/components/index.vue";
// Pages
import Flow from "./pages/flow.vue";

// Dynamic import for component pages
const componentPages = import.meta.glob("./pages/components/*.vue");

const componentsRoutes: RouteRecordRaw[] = [
  {
    path: "",
    name: "components-index",
    component: ComponentsIndex,
  },
];

for (const path in componentPages) {
  const fileName = path.split("/").pop()?.replace(".vue", "");
  if (fileName === "index") continue;

  componentsRoutes.push({
    path: fileName!,
    name: `components-${fileName}`,
    component: componentPages[path],
  });
}

export const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "index",
    component: Flow,
  },
  {
    path: "/flow",
    redirect: "/",
  },
  {
    path: "/components",
    component: ComponentsLayout,
    children: componentsRoutes,
  },
];
