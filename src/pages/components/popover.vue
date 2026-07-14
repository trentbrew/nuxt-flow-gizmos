<template>
  <component-section
    id="popover"
    title="Popover"
    description="Displays rich content in a portal, triggered by a button."
  >
    <ui-popover>
      <ui-popover-trigger as-child>
        <ui-button variant="outline">Open Popover</ui-button>
      </ui-popover-trigger>
      <ui-popover-content class="w-80">
        <div class="space-y-2">
          <h4 class="font-medium">Popover Title</h4>
          <p class="text-muted-foreground text-sm">This is a popover content area.</p>
        </div>
      </ui-popover-content>
    </ui-popover>
  </component-section>
</template>
