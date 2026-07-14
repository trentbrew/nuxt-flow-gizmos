<template>
  <component-section
    id="checkbox"
    title="Checkbox"
    description="A control that allows the user to toggle between checked and not checked."
  >
    <div class="flex flex-col gap-3">
      <div class="flex items-center gap-2">
        <ui-checkbox id="c1" />
        <ui-label for="c1">Accept terms and conditions</ui-label>
      </div>
      <div class="flex items-center gap-2">
        <ui-checkbox id="c2" :checked="true" />
        <ui-label for="c2">Checked by default</ui-label>
      </div>
      <div class="flex items-center gap-2">
        <ui-checkbox id="c3" :disabled="true" />
        <ui-label for="c3">Disabled</ui-label>
      </div>
    </div>
  </component-section>
</template>
