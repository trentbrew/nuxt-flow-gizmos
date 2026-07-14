<template>
  <component-section
    id="separator"
    title="Separator"
    description="Visually or semantically separates content."
  >
    <div class="space-y-4">
      <div>
        <p class="text-sm">Horizontal separator</p>
        <ui-separator class="my-4" />
        <p class="text-sm">Content below</p>
      </div>
      <div class="flex items-center gap-4">
        <p class="text-sm">Vertical</p>
        <ui-separator orientation="vertical" class="h-8" />
        <p class="text-sm">Separator</p>
      </div>
    </div>
  </component-section>
</template>
