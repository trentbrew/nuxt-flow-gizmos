<template>
  <ui-sidebar-provider>
    <ui-sidebar collapsible="icon">
      <ui-sidebar-header>
        <ui-sidebar-menu>
          <ui-sidebar-menu-item>
            <ui-sidebar-menu-button as-child>
              <router-link to="/">
                <ui-icon name="lucide:home" />
                <span>Home</span>
              </router-link>
            </ui-sidebar-menu-button>
          </ui-sidebar-menu-item>
        </ui-sidebar-menu>
      </ui-sidebar-header>

      <ui-sidebar-content>
        <ui-sidebar-group>
          <ui-sidebar-group-label>Components</ui-sidebar-group-label>
          <ui-sidebar-group-content>
            <ui-sidebar-menu>
              <ui-collapsible
                v-for="category in categories"
                :key="category.id"
                :default-open="true"
                class="group/collapsible"
              >
                <ui-sidebar-menu-item>
                  <ui-collapsible-trigger as-child>
                    <ui-sidebar-menu-button>
                      <ui-icon :name="category.icon" />
                      <span>{{ category.label }}</span>
                      <ui-icon
                        name="lucide:chevron-right"
                        class="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90"
                      />
                    </ui-sidebar-menu-button>
                  </ui-collapsible-trigger>
                  <ui-collapsible-content>
                    <ui-sidebar-menu-sub>
                      <ui-sidebar-menu-sub-item
                        v-for="component in category.components"
                        :key="component.id"
                      >
                        <ui-sidebar-menu-sub-button
                          as-child
                          :is-active="activeComponent === component.id"
                        >
                          <router-link :to="`/components/${component.id}`">
                            {{ component.name }}
                          </router-link>
                        </ui-sidebar-menu-sub-button>
                      </ui-sidebar-menu-sub-item>
                    </ui-sidebar-menu-sub>
                  </ui-collapsible-content>
                </ui-sidebar-menu-item>
              </ui-collapsible>
            </ui-sidebar-menu>
          </ui-sidebar-group-content>
        </ui-sidebar-group>
      </ui-sidebar-content>
    </ui-sidebar>

    <ui-sidebar-inset>
      <header
        class="bg-background/95 supports-backdrop-filter:bg-background/60 sticky top-0 z-40 flex h-14 items-center gap-4 border-b px-6 backdrop-blur"
      >
        <ui-sidebar-trigger />
        <div class="flex-1">
          <ui-heading size="h4">Component Showcase</ui-heading>
        </div>
        <ui-button
          variant="ghost"
          size="icon-sm"
          :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="toggleDark()"
        >
          <ui-icon :name="isDark ? 'lucide:moon' : 'lucide:sun'" />
        </ui-button>
      </header>

      <main class="flex-1 overflow-y-auto p-6">
        <div class="mx-auto max-w-6xl space-y-16">
          <router-view />
        </div>
      </main>
    </ui-sidebar-inset>
  </ui-sidebar-provider>
</template>

<script setup lang="ts">
  import { useDark, useToggle } from "@vueuse/core";

  const isDark = useDark();
  const toggleDark = useToggle(isDark);
  const route = useRoute();

  const activeComponent = computed(() => {
    return route.path.split("/").pop();
  });

  const categories = [
    {
      id: "actions",
      label: "Actions",
      icon: "lucide:mouse-pointer-click",
      components: [
        { id: "button", name: "Button" },
        { id: "badge", name: "Badge" },
      ],
    },
    {
      id: "forms",
      label: "Forms",
      icon: "lucide:file-input",
      components: [
        { id: "input", name: "Input" },
        { id: "textarea", name: "Textarea" },
        { id: "checkbox", name: "Checkbox" },
        { id: "switch", name: "Switch" },
        { id: "slider", name: "Slider" },
      ],
    },
    {
      id: "layout",
      label: "Layout",
      icon: "lucide:layout-grid",
      components: [
        { id: "card", name: "Card" },
        { id: "separator", name: "Separator" },
        { id: "divider", name: "Divider" },
      ],
    },
    {
      id: "feedback",
      label: "Feedback",
      icon: "lucide:bell",
      components: [
        { id: "alert", name: "Alert" },
        { id: "skeleton", name: "Skeleton" },
        { id: "progress", name: "Progress" },
      ],
    },
    {
      id: "display",
      label: "Data Display",
      icon: "lucide:database",
      components: [
        { id: "avatar", name: "Avatar" },
        { id: "tooltip", name: "Tooltip" },
        { id: "kbd", name: "Keyboard" },
        { id: "table", name: "Table" },
      ],
    },
    {
      id: "overlays",
      label: "Overlays",
      icon: "lucide:layers",
      components: [
        { id: "dialog", name: "Dialog" },
        { id: "popover", name: "Popover" },
      ],
    },
    {
      id: "navigation",
      label: "Navigation",
      icon: "lucide:navigation",
      components: [
        { id: "tabs", name: "Tabs" },
        { id: "accordion", name: "Accordion" },
        { id: "collapsible", name: "Collapsible" },
      ],
    },
    {
      id: "charts",
      label: "Charts",
      icon: "lucide:bar-chart-3",
      components: [
        { id: "line-chart", name: "Line Chart" },
        { id: "area-chart", name: "Area Chart" },
        { id: "bar-chart", name: "Bar Chart" },
        { id: "donut-chart", name: "Donut Chart" },
      ],
    },
    {
      id: "tasks",
      label: "Task Management",
      icon: "lucide:list-todo",
      components: [{ id: "task-management", name: "Task Management" }],
    },
  ];
</script>
