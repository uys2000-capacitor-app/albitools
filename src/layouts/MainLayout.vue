<template>
  <div class="flex flex-col h-full flex-nowrap overflow-hidden">
    <TheHeader />
    <div class="flex flex-col grow overflow-auto">
      <RouterView v-slot="{ Component }">
        <Transition name="layout">
          <keep-alive>
            <component :is="Component" />
          </keep-alive>
        </Transition>
      </RouterView>
    </div>
  </div>
</template>

<script lang="ts">
import { defineAsyncComponent, KeepAlive, Transition } from 'vue';
import { RouterView } from 'vue-router'

export default {
  components: {
    RouterView, Transition, KeepAlive,
    TheHeader: defineAsyncComponent(() => import('@/components/shared/TheHeader.vue')),
  }
}
</script>
