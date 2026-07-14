<template>
  <component-section
    id="button"
    title="Button"
    description="Display a button or a component that looks like a button."
  >
    <div class="mb-2 flex flex-wrap gap-2">
      <ui-button>Default</ui-button>
      <ui-button variant="destructive">Destructive</ui-button>
      <ui-button variant="outline">Outline</ui-button>
      <ui-button variant="secondary">Secondary</ui-button>
      <ui-button variant="ghost">Ghost</ui-button>
      <ui-button variant="link">Link</ui-button>
    </div>
    <div class="mb-2 flex flex-wrap gap-2">
      <ui-button size="xs">Extra Small</ui-button>
      <ui-button size="sm">Small</ui-button>
      <ui-button>Default</ui-button>
      <ui-button size="lg">Large</ui-button>
    </div>
    <div class="mb-2 flex flex-wrap gap-2">
      <ui-button icon="lucide:arrow-right" icon-placement="right">With Icon</ui-button>
      <ui-button :loading="true">Loading</ui-button>
      <ui-button :disabled="true">Disabled</ui-button>
    </div>
  </component-section>
</template>
