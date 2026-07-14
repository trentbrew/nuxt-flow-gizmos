<template>
  <component-section
    id="tabs"
    title="Tabs"
    description="A set of layered sections of content—known as tab panels—that are displayed one at a time."
  >
    <ui-tabs default-value="account" class="w-full max-w-md">
      <ui-tabs-list class="grid w-full grid-cols-2">
        <ui-tabs-trigger value="account">Account</ui-tabs-trigger>
        <ui-tabs-trigger value="password">Password</ui-tabs-trigger>
      </ui-tabs-list>
      <ui-tabs-content value="account">
        <ui-card>
          <ui-card-header>
            <ui-card-title>Account</ui-card-title>
            <ui-card-description>Account settings content</ui-card-description>
          </ui-card-header>
          <ui-card-content class="space-y-2">
            <p class="text-sm">Make changes to your account here.</p>
          </ui-card-content>
        </ui-card>
      </ui-tabs-content>
      <ui-tabs-content value="password">
        <ui-card>
          <ui-card-header>
            <ui-card-title>Password</ui-card-title>
            <ui-card-description>Password settings content</ui-card-description>
          </ui-card-header>
          <ui-card-content class="space-y-2">
            <p class="text-sm">Change your password here.</p>
          </ui-card-content>
        </ui-card>
      </ui-tabs-content>
    </ui-tabs>
  </component-section>
</template>
