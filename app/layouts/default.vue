<script setup lang="ts">


const searchQuery = ref("")
const {collapseState, turnState} = useCollapse(true);
const nav = useHeaderNav();


</script>


<template>
  <UApp class="min-h-screen">
    <UHeader class="bg-[var(--ui-bg-secondary)]">
      <template #title>
        <div class="flex items-center gap-2 h-[var(--ui-header-height)]">
          <UButton icon="gg:menu-boxed" variant="ghost" color="neutral" size="xl" @click="turnState"/>
          <span>LOGO</span>
        </div>
      </template>
      <template #right>
        <UInput
        v-model="searchQuery"
        placeholder="Search..."
        icon="ic:baseline-search"
        >
        <template v-if="searchQuery?.length" #trailing>
          <UButton
          variant="link"
          size="sm"
          icon="ic:baseline-cancel"
          aria-label="Clear input"
          @click="searchQuery = ''"
          />
        </template>
      </UInput>
      <UColorModeButton size="xl"/>
      <UButton
      to ="https://github.com/nuxt/ui"
      icon="mdi:github"
      variant="ghost"
      color="neutral"
      size="xl" />
      </template>
    </UHeader>
    <UMain class="bg-[var(--ui-bg-primary)]">
      <UDashboardGroup class="pt-[var(--ui-header-height)]">
        <UDashboardSidebar
          v-model:collapsed="collapseState"
          collapsible
          class="bg-[var(--ui-bg-secondary)]"
          >
          <UNavigationMenu :items="nav" orientation="vertical"/>
        </UDashboardSidebar>
        <UContainer class="my-10">
          <slot />
        </UContainer>
      </UDashboardGroup>
    </UMain>
  </UApp>
</template>

<style lang="scss">

</style>