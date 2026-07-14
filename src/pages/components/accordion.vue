<template>
  <component-section
    id="accordion"
    title="Accordion"
    description="A vertically stacked set of interactive headings that each reveal a section of content."
  >
    <ui-accordion type="single" collapsible class="w-full max-w-md">
      <ui-accordion-item value="item-1">
        <ui-accordion-trigger>Is it accessible?</ui-accordion-trigger>
        <ui-accordion-content>
          Yes. It adheres to the WAI-ARIA design pattern.
        </ui-accordion-content>
      </ui-accordion-item>
      <ui-accordion-item value="item-2">
        <ui-accordion-trigger>Is it styled?</ui-accordion-trigger>
        <ui-accordion-content>
          Yes. It comes with default styles that matches the other components.
        </ui-accordion-content>
      </ui-accordion-item>
      <ui-accordion-item value="item-3">
        <ui-accordion-trigger>Is it animated?</ui-accordion-trigger>
        <ui-accordion-content>
          Yes. It's animated by default, but you can disable it.
        </ui-accordion-content>
      </ui-accordion-item>
    </ui-accordion>
  </component-section>
</template>
