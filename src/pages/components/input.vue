<template>
  <component-section id="input" title="Input" description="Input field for text entry.">
    <div class="grid gap-4 sm:grid-cols-2">
      <ui-input placeholder="Default input" />
      <ui-input placeholder="With icon" icon="lucide:search" />
      <ui-input placeholder="Disabled" :disabled="true" />
      <ui-input placeholder="Error" aria-invalid="true" />
    </div>
  </component-section>
</template>
