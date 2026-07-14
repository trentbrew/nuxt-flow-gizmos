<template>
  <component-section
    id="card"
    title="Card"
    description="Displays a card with header, content, and footer."
  >
    <ui-card class="w-full max-w-md">
      <ui-card-header>
        <ui-card-title>Card Title</ui-card-title>
        <ui-card-description>Card description goes here</ui-card-description>
      </ui-card-header>
      <ui-card-content>
        <p>This is the card content area. You can put any content here.</p>
      </ui-card-content>
      <ui-card-footer class="flex gap-2">
        <ui-button variant="outline">Cancel</ui-button>
        <ui-button>Confirm</ui-button>
      </ui-card-footer>
    </ui-card>
  </component-section>
</template>
