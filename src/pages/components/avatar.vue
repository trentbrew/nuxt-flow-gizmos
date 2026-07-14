<template>
  <component-section
    id="avatar"
    title="Avatar"
    description="An image element with a fallback for representing the user."
  >
    <div class="flex gap-2">
      <ui-avatar src="https://github.com/shadcn.png" alt="Avatar" fallback="CN" />
      <ui-avatar fallback="AB" />
    </div>
  </component-section>
</template>
