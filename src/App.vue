<template>
  <RouterView v-slot="{ Component }">
    <Transition name="layout">
      <component :is="Component" />
    </Transition>
  </RouterView>
</template>

<script lang="ts">
import { Transition } from 'vue';
import { RouterView } from 'vue-router'
import { hideSplashScreen } from './services/capacitor/splashScreen';
import { useServerStore } from './stores/server';

export default {
  components: { RouterView, Transition },
  data() {
    return {
      server: useServerStore()
    }
  },
  async mounted() {
    await this.server.init()
    this.server.checkIsLogged()
    hideSplashScreen()
  }
}
</script>
