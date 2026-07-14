<template>
  <component-section
    id="tooltip"
    title="Tooltip"
    description="A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it."
  >
    <ui-tooltip>
      <ui-tooltip-trigger as-child>
        <ui-button variant="outline">Hover me</ui-button>
      </ui-tooltip-trigger>
      <ui-tooltip-content>
        <p>This is a tooltip</p>
      </ui-tooltip-content>
    </ui-tooltip>
  </component-section>
</template>
