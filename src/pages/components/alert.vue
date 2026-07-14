<template>
  <component-section id="alert" title="Alert" description="Displays a callout for user attention.">
    <div class="space-y-4">
      <ui-alert>
        <div class="flex items-center gap-2">
          <ui-icon name="lucide:info" />
          <ui-alert-title>Default Alert</ui-alert-title>
        </div>
        <ui-alert-description>This is a default alert message.</ui-alert-description>
      </ui-alert>
      <ui-alert variant="destructive">
        <div class="flex items-center gap-2">
          <ui-icon name="lucide:alert-triangle" />
          <ui-alert-title>Destructive Alert</ui-alert-title>
        </div>
        <ui-alert-description>This is a destructive alert message.</ui-alert-description>
      </ui-alert>
    </div>
  </component-section>
</template>
