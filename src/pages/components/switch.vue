<template>
  <component-section
    id="switch"
    title="Switch"
    description="A control that allows the user to toggle between on and off."
  >
    <div class="flex flex-col gap-3">
      <div class="flex items-center gap-2">
        <ui-switch id="s1" />
        <ui-label for="s1">Enable notifications</ui-label>
      </div>
      <div class="flex items-center gap-2">
        <ui-switch id="s2" :default-checked="true" />
        <ui-label for="s2">Enabled by default</ui-label>
      </div>
    </div>
  </component-section>
</template>
