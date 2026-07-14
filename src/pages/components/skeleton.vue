<template>
  <component-section
    id="skeleton"
    title="Skeleton"
    description="Use to show a placeholder while content is loading."
  >
    <div class="flex flex-col space-y-3">
      <ui-skeleton class="h-[125px] w-[250px] rounded-xl" />
      <div class="space-y-2">
        <ui-skeleton class="h-4 w-[250px]" />
        <ui-skeleton class="h-4 w-[200px]" />
      </div>
    </div>
  </component-section>
</template>
