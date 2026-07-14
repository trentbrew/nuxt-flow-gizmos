<template>
  <component-section
    id="progress"
    title="Progress"
    description="Displays an indicator showing the completion progress of a task."
  >
    <div class="space-y-4">
      <ui-progress :model-value="25" class="w-full" />
      <ui-progress :model-value="50" class="w-full" />
      <ui-progress :model-value="75" class="w-full" />
    </div>
  </component-section>
</template>
