<template>
  <component-section
    id="dialog"
    title="Dialog"
    description="A window overlaid on either the primary window or another dialog window."
  >
    <ui-dialog>
      <ui-dialog-trigger as-child>
        <ui-button>Open Dialog</ui-button>
      </ui-dialog-trigger>
      <ui-dialog-content>
        <ui-dialog-header>
          <ui-dialog-title>Dialog Title</ui-dialog-title>
          <ui-dialog-description>
            This is a dialog description. You can put any content here.
          </ui-dialog-description>
        </ui-dialog-header>
        <div class="py-4">Dialog content goes here...</div>
        <ui-dialog-footer>
          <ui-button variant="outline">Cancel</ui-button>
          <ui-button>Confirm</ui-button>
        </ui-dialog-footer>
      </ui-dialog-content>
    </ui-dialog>
  </component-section>
</template>
